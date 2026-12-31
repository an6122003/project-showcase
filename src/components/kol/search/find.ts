import { parseArticle, type Block } from '../blog/post';
import type { KolPost } from '../posts';

/** One word of a text: where it is, its letters without the tone, the same letters without any mark, and the tone. */
type Word = { at: number; letters: string; bare: string; tone: string };
type Line = { text: string; words: Word[] };
/** A spot in a post that has its own address: a section, a heading in it or a named prompt. */
type Place = { id: string; title: Line; text: Line };
export type Doc = { post: KolPost; name: Line; title: Line; description: Line; places: Place[] };
export type Piece = { text: string; isMatch: boolean };
export type Found = { post: KolPost; title: Piece[]; snippet: Piece[]; places: Array<{ id: string; title: Piece[] }> };
/** One word that was typed: how many letters it marks, and which words it finds. */
type Test = { size: number; isHit: (word: Word) => boolean };

const TONES = /[\u0300\u0301\u0303\u0309\u0323]/g;

function toWord(text: string, at: number): Word {
  const parts = text.toLowerCase().normalize('NFD');
  return {
    at,
    letters: parts.replace(TONES, '').normalize('NFC'),
    bare: parts.replace(/\p{M}/gu, '').replace(/đ/g, 'd'),
    tone: parts.match(TONES)?.[0] ?? '',
  };
}

function toLine(input: string): Line {
  const text = input.normalize('NFC');
  return { text, words: Array.from(text.matchAll(/[\p{L}\p{N}]+/gu), match => toWord(match[0], match.index)) };
}

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '');

function textOf(block: Block): string {
  switch (block.kind) {
    case 'list':
      return block.items.map(item => plain(item).replace(/[^.!?:]$/, '$&.')).join(' ');
    case 'image':
      return block.alt;
    case 'button':
      return block.label;
    case 'heading':
      return block.title;
    case 'compare':
      return block.caption;
    case 'prompt':
      return block.texts.map(part => [part.note, part.text].filter(Boolean).join(' ')).join(' ');
    case 'gate':
      return block.preview;
    default:
      return plain(block.text);
  }
}

/** Splits a post into places to search. Without its text, only the title and description are searched. */
export function toDoc(post: KolPost, markdown = ''): Doc {
  const { intro, sections } = parseArticle(markdown);
  const join = (blocks: Block[]) => toLine(blocks.map(textOf).join(' ').replace(/\s+/g, ' ').trim());
  const places = sections.flatMap(({ id, title, blocks }) => {
    const parts = [{ id, title, blocks: [] as Block[] }];
    const prompts: typeof parts = [];
    for (const block of blocks) {
      if (block.kind === 'heading') parts.push({ id: block.id, title: block.title, blocks: [] });
      else if (block.kind === 'prompt' && block.title) prompts.push({ id: block.id ?? id, title: block.title, blocks: [block] });
      else parts[parts.length - 1].blocks.push(block);
    }
    return [...parts, ...prompts].map(part => ({ id: part.id, title: toLine(part.title), text: join(part.blocks) }));
  });
  return {
    post,
    name: toLine(post.name),
    title: toLine(post.title),
    description: toLine(post.description),
    places: [{ id: '', title: toLine(''), text: join(intro) }, ...places],
  };
}

type Way = (typed: Word, word: Word) => boolean;
const isExact: Way = (typed, word) => word.letters === typed.letters && word.tone === typed.tone;

/** Marks that were left out don't matter: "do hoa" finds "đồ hoạ". Once a tone is typed the letters are final: "đá" doesn't find "đất". */
const startsLike: Way = (typed, word) =>
  typed.tone
    ? word.tone === typed.tone && word.letters.startsWith(typed.letters)
    : [...typed.letters].every((letter, index) => letter === word.letters[index] || letter === word.bare[index]);

const isLike: Way = (typed, word) => word.letters.length === typed.letters.length && startsLike(typed, word);

/** Each word is looked for in the closest way that finds something: as it was typed, then without the marks left out, then as the start of a longer word. */
function toTests(docs: Doc[], query: string): Test[] {
  const typed = [...new Map(toLine(query).words.map(word => [word.letters + word.tone, word])).values()];
  const words = docs.flatMap(doc => [doc.name, doc.title, doc.description, ...doc.places.flatMap(place => [place.title, place.text])]).flatMap(line => line.words);
  // Without a single mark, "anh" can be "ảnh" as well as "anh".
  const hasMarks = typed.some(word => word.tone || word.letters !== word.bare);
  const ways = hasMarks ? [isExact, isLike, startsLike] : [isLike, startsLike];
  return typed.map(one => {
    const way = ways.find(isHit => words.some(word => isHit(one, word))) ?? startsLike;
    return { size: one.letters.length, isHit: word => way(one, word) };
  });
}

const isPhraseAt = ({ words }: Line, tests: Test[], at: number) => tests.length > 1 && tests.every(({ isHit }, step) => at + step < words.length && isHit(words[at + step]));

function strength(line: Line, tests: Test[]) {
  const each = tests.map(({ isHit }) => {
    const count = line.words.filter(isHit).length;
    return count ? 1 + Math.min(count - 1, 6) * 0.1 : 0;
  });
  return { each, isPhrase: line.words.some((_, at) => isPhraseAt(line, tests, at)) };
}

function mark({ text, words }: Line, tests: Test[]): Piece[] {
  const pieces: Piece[] = [];
  let from = 0;
  const cutAt = (to: number, isMatch: boolean) => {
    if (to > from) pieces.push({ text: text.slice(from, to), isMatch });
    from = to;
  };
  for (const word of words) {
    const size = Math.max(0, ...tests.filter(({ isHit }) => isHit(word)).map(test => test.size));
    if (!size) continue;
    cutAt(word.at, false);
    cutAt(word.at + size, true);
  }
  cutAt(text.length, false);
  return pieces;
}

const REACH = 120;

/** The part of the text with the most different words close together. */
function snippetOf(doc: Doc, tests: Test[]) {
  let best = { score: 0, text: '', from: 0 };
  for (const { text: line } of doc.places) {
    const hits = line.words.flatMap((word, index) => tests.flatMap(({ isHit }, which) => (isHit(word) ? [{ at: word.at, index, which }] : [])));
    hits.forEach((hit, index) => {
      const near = hits.slice(index).filter(other => other.at < hit.at + REACH);
      const score = new Set(near.map(other => other.which)).size * 2 + (isPhraseAt(line, tests, hit.index) ? 3 : 0);
      if (score > best.score) best = { score, text: line.text, from: hit.at };
    });
  }
  if (!best.score) return mark(doc.description, tests);
  const wordStart = best.from < 40 ? 0 : best.text.lastIndexOf(' ', best.from - 28) + 1;
  const wordEnd = best.text.indexOf(' ', best.from + REACH);
  const cut = best.text.slice(wordStart, wordEnd < 0 ? undefined : wordEnd);
  return mark(toLine(`${wordStart ? '…' : ''}${cut}${wordEnd < 0 ? '' : '…'}`), tests);
}

/** Every word must be somewhere in the post. The title counts most, then headings, then the text. */
export function find(docs: Doc[], query: string): Found[] {
  const tests = toTests(docs, query);
  if (!tests.length) return [];
  const results = docs.flatMap(doc => {
    const fields = [
      { ...strength(doc.name, tests), weight: 12, phrase: 15 },
      { ...strength(doc.title, tests), weight: 12, phrase: 15 },
      { ...strength(doc.description, tests), weight: 5, phrase: 8 },
      ...doc.places.flatMap(place => [
        { ...strength(place.title, tests), weight: 6, phrase: 8 },
        { ...strength(place.text, tests), weight: 2, phrase: 5 },
      ]),
    ];
    const perWord = tests.map((_, which) => Math.max(...fields.map(field => field.each[which] * field.weight)));
    if (perWord.includes(0)) return [];
    const phrase = Math.max(...fields.map(field => (field.isPhrase ? field.phrase : 0)));
    const places = doc.places
      .filter(place => place.id)
      .map(place => {
        const title = strength(place.title, tests);
        const text = strength(place.text, tests);
        const isAll = tests.every((_, which) => title.each[which] || text.each[which]);
        const total = tests.reduce((sum, _, which) => sum + title.each[which] * 5 + text.each[which], 0);
        return { place, score: isAll ? total + (title.isPhrase ? 9 : 0) + (text.isPhrase ? 4 : 0) : 0 };
      })
      .filter(({ score }) => score > 0)
      .sort((one, two) => two.score - one.score)
      .slice(0, 3);
    return [{
      post: doc.post,
      score: perWord.reduce((sum, value) => sum + value, 0) + phrase,
      title: mark(doc.title, tests),
      snippet: snippetOf(doc, tests),
      places: places.map(({ place }) => ({ id: place.id, title: mark(place.title, tests) })),
    }];
  });
  return results.sort((one, two) => two.score - one.score);
}
