import { parseArticle, type Block } from '../blog/post';
import type { KolPost } from '../posts';

/** A spot in a post that has its own address: a section or a named prompt. */
type Place = { id: string; title: string; text: string };
export type Doc = { post: KolPost; places: Place[] };
export type Piece = { text: string; isMatch: boolean };
export type Found = { post: KolPost; title: Piece[]; snippet: Piece[]; places: Array<{ id: string; title: Piece[] }> };

/** Changes text letter for letter before comparing, so a spot found in the result is the same spot in the original. */
type Fold = (text: string) => string;
const eachLetter = (change: (letter: string) => string): Fold => text => Array.from({ length: text.length }, (_, index) => change(text[index])[0]).join('');
const lowercase = eachLetter(letter => letter.toLowerCase());
/** Also drops the Vietnamese marks. */
const bare = eachLetter(letter => letter.normalize('NFD')[0].toLowerCase().replace('đ', 'd'));

const wordsIn = (query: string, fold: Fold) => [...new Set(fold(query.normalize('NFC')).split(/[^\p{L}\p{N}]+/u).filter(Boolean))];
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
  const { intro, sections } = parseArticle(markdown.normalize('NFC'));
  const join = (blocks: Block[]) => blocks.map(textOf).join(' ').replace(/\s+/g, ' ').trim();
  const isNamed = (block: Block) => block.kind === 'prompt' && Boolean(block.title);
  const places = sections.flatMap(section => [
    { id: section.id, title: section.title, text: join(section.blocks.filter(block => !isNamed(block))) },
    ...section.blocks.flatMap(block => (block.kind === 'prompt' && block.title ? [{ id: block.id ?? section.id, title: block.title, text: join([block]) }] : [])),
  ]);
  return { post, places: [{ id: '', title: '', text: join(intro) }, ...places] };
}

/** Where the text has a word that starts with this one. */
function spots(folded: string, word: string) {
  const starts: number[] = [];
  for (let at = folded.indexOf(word); at >= 0; at = folded.indexOf(word, at + 1)) {
    if (at === 0 || !/[\p{L}\p{N}]/u.test(folded[at - 1])) starts.push(at);
  }
  return starts;
}

function strength(text: string, words: string[], fold: Fold) {
  const folded = fold(text);
  const each = words.map(word => {
    const count = spots(folded, word).length;
    return count ? 1 + Math.min(count - 1, 6) * 0.1 : 0;
  });
  const isPhrase = words.length > 1 && folded.replace(/[^\p{L}\p{N}]+/gu, ' ').includes(words.join(' '));
  return { each, isPhrase };
}

function mark(text: string, words: string[], fold: Fold): Piece[] {
  const folded = fold(text);
  const isHit = new Array<boolean>(text.length).fill(false);
  for (const word of words) for (const at of spots(folded, word)) isHit.fill(true, at, at + word.length);
  const pieces: Piece[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const last = pieces[pieces.length - 1];
    if (last && last.isMatch === isHit[index]) last.text += text[index];
    else pieces.push({ text: text[index], isMatch: isHit[index] });
  }
  return pieces;
}

const REACH = 120;

/** The part of the text with the most different words close together. */
function snippetOf(doc: Doc, words: string[], fold: Fold) {
  let best = { score: 0, text: '', from: 0 };
  for (const { text } of doc.places) {
    const folded = fold(text);
    const hits = words.flatMap((word, which) => spots(folded, word).map(at => ({ at, which }))).sort((one, two) => one.at - two.at);
    hits.forEach((hit, index) => {
      const near = hits.slice(index).filter(other => other.at < hit.at + REACH);
      const isPhrase = words.length > 1 && folded.slice(hit.at, hit.at + words.join(' ').length) === words.join(' ');
      const score = new Set(near.map(other => other.which)).size * 2 + (isPhrase ? 3 : 0);
      if (score > best.score) best = { score, text, from: hit.at };
    });
  }
  if (!best.score) return mark(doc.post.description, words, fold);
  const wordStart = best.from < 40 ? 0 : best.text.lastIndexOf(' ', best.from - 28) + 1;
  const wordEnd = best.text.indexOf(' ', best.from + REACH);
  const cut = best.text.slice(wordStart, wordEnd < 0 ? undefined : wordEnd);
  return mark(`${wordStart ? '…' : ''}${cut}${wordEnd < 0 ? '' : '…'}`, words, fold);
}

/** Every word must be somewhere in the post. The title counts most, then headings, then the text. */
function findWith(docs: Doc[], query: string, fold: Fold): Found[] {
  const words = wordsIn(query, fold);
  if (!words.length) return [];
  const results = docs.flatMap(doc => {
    const { post } = doc;
    const fields = [
      { ...strength(`${post.name} ${post.title}`, words, fold), weight: 12, phrase: 15 },
      { ...strength(post.description, words, fold), weight: 5, phrase: 8 },
      ...doc.places.flatMap(place => [
        { ...strength(place.title, words, fold), weight: 6, phrase: 8 },
        { ...strength(place.text, words, fold), weight: 2, phrase: 5 },
      ]),
    ];
    const perWord = words.map((_, which) => Math.max(...fields.map(field => field.each[which] * field.weight)));
    if (perWord.includes(0)) return [];
    const phrase = Math.max(...fields.map(field => (field.isPhrase ? field.phrase : 0)));
    const places = doc.places
      .filter(place => place.id)
      .map(place => {
        const title = strength(place.title, words, fold);
        const text = strength(place.text, words, fold);
        const isAll = words.every((_, which) => title.each[which] || text.each[which]);
        const total = words.reduce((sum, _, which) => sum + title.each[which] * 5 + text.each[which], 0);
        return { place, score: isAll ? total + (title.isPhrase ? 9 : 0) + (text.isPhrase ? 4 : 0) : 0 };
      })
      .filter(({ score }) => score > 0)
      .sort((one, two) => two.score - one.score)
      .slice(0, 3);
    return [{
      post,
      score: perWord.reduce((sum, value) => sum + value, 0) + phrase,
      title: mark(post.title, words, fold),
      snippet: snippetOf(doc, words, fold),
      places: places.map(({ place }) => ({ id: place.id, title: mark(place.title, words, fold) })),
    }];
  });
  return results.sort((one, two) => two.score - one.score);
}

/** "ánh sáng" finds just that. Typed without marks, or with marks no post has ("đồ họa" for "đồ hoạ"), the marks are ignored. */
export function find(docs: Doc[], query: string): Found[] {
  const exact = lowercase(query.normalize('NFC')) === bare(query.normalize('NFC')) ? [] : findWith(docs, query, lowercase);
  return exact.length ? exact : findWith(docs, query, bare);
}
