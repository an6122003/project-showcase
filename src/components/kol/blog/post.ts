import { resolveAsset } from '../data';

export type PromptText = { note?: string; text: string };

export type Block =
  | { kind: 'text'; text: string }
  | { kind: 'list'; items: string[]; ordered: boolean }
  | { kind: 'quote'; text: string }
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'button'; label: string; href: string }
  | { kind: 'heading'; id: string; number?: string; title: string }
  | PromptBlock
  | { kind: 'code'; text: string; language: string }
  | CompareBlock
  | FileBlock
  | GateBlock;

/** A named prompt can hold more than one text: "Con phố" has one for the code and one for the pictures. */
export type PromptBlock = { kind: 'prompt'; id?: string; number?: string; title?: string; long: boolean; texts: PromptText[] };
/** Two pictures of the same spot, before and after. */
export type CompareBlock = { kind: 'compare'; before: string; after: string; caption: string };
/** A whole file to download or copy. */
export type FileBlock = { kind: 'file'; name: string; text: string };
/** The email box. `preview` is public; the gift itself comes from the server. */
export type GateBlock = { kind: 'gate'; post: string; what: string; preview: string; isPage: boolean };
export type Section = { id: string; title: string; blocks: Block[] };
export type Article = { intro: Block[]; sections: Section[]; minutes: number };

export function slugify(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Keeps a two-word name like "Sài Gòn" on one line in big titles. Longer runs are Title Case, not names. */
export function keepNames(text: string) {
  const words = text.split(' ');
  const isName = (word?: string) => /^\p{Lu}\p{Ll}+$/u.test(word ?? '');
  return words.reduce((line, word, index) => {
    if (!index) return word;
    const isPair = isName(word) && isName(words[index - 1]) && !isName(words[index - 2]) && !isName(words[index + 1]);
    return line + (isPair ? '\u00a0' : ' ') + word;
  }, '');
}

// Text exported from some editors has empty lines around and between every line of code (and doubled spaces).
// Close the regular gaps and keep the bigger ones, which are the real paragraph breaks.
function tidyCode(lines: string[]) {
  const written = lines.flatMap((line, index) => (line.trim() ? [index] : []));
  const gaps = written.slice(1).map((line, index) => line - written[index] - 1);
  const isSpacedOut = written.length > 0 && written[0] > 0 && written[written.length - 1] < lines.length - 1 && !gaps.includes(0);
  if (!isSpacedOut) return lines.join('\n');
  const usual = Math.min(3, ...gaps);
  return written.map((line, index) => (index && gaps[index - 1] > usual ? '\n' : '') + lines[line].trimEnd().replace(/(\S) {2,}/g, '$1 ')).join('\n');
}

/** Reads the posts' markdown into data, so each design can lay it out its own way. The title comes from the list in posts.ts. */
export function parseArticle(markdown: string): Article {
  const intro: Block[] = [];
  const sections: Section[] = [];
  let current = intro;
  let list: { items: string[]; ordered: boolean } | null = null;
  let fence: { marks: number; language: string; lines: string[] } | null = null;

  const flushList = () => {
    if (list) current.push({ kind: 'list', ...list });
    list = null;
  };

  const addPrompt = (text: string, long: boolean) => {
    const last = current[current.length - 1];
    const note = last?.kind === 'text' ? last.text : undefined;
    const above = note ? current[current.length - 2] : last;
    // "### 1. Name", one line about it, then the prompt: that is one card.
    if (above?.kind === 'heading') {
      current.splice(note ? -2 : -1);
      current.push({ kind: 'prompt', id: above.id, number: above.number, title: above.title, long, texts: [{ note, text }] });
    } else if (above?.kind === 'prompt' && above.title) {
      if (note) current.pop();
      above.texts.push({ note, text });
    } else {
      current.push({ kind: 'prompt', long, texts: [{ text }] });
    }
  };

  const closeFence = () => {
    if (!fence) return;
    const { language, lines } = fence;
    const text = lines.join('\n');
    if (language === 'prompt' || language === 'prompt long') {
      addPrompt(text, language === 'prompt long');
    } else if (/^gate(-page)? /.test(language)) {
      // "gate post-name" opens one prompt; "gate-page post-name what it opens" opens a piece of the post.
      const [name, post, ...what] = language.split(/\s+/);
      current.push({ kind: 'gate', post, what: what.join(' ') || 'prompt', preview: text, isPage: name === 'gate-page' });
    } else if (language === 'compare') {
      // The picture before, the picture after, then the caption.
      const [before = '', after = '', caption = ''] = lines.map(line => line.trim()).filter(Boolean);
      current.push({ kind: 'compare', before, after, caption });
    } else if (language.startsWith('file ')) {
      current.push({ kind: 'file', name: language.slice(5).trim(), text });
    } else {
      current.push({ kind: 'code', text: tidyCode(lines), language });
    }
    fence = null;
  };

  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    // A block ends at the same marks it started with, so a file wrapped in ```` can hold ``` blocks of its own.
    const mark = trimmed.match(/^(`{3,})([^`]*)$/);
    if (fence) {
      if (mark && !mark[2] && mark[1].length >= fence.marks) closeFence();
      else fence.lines.push(line);
      continue;
    }
    if (mark) {
      flushList();
      fence = { marks: mark[1].length, language: mark[2].trim(), lines: [] };
      continue;
    }
    // An empty line does not end a list: some posts leave one between items.
    if (!trimmed) continue;

    const item = trimmed.match(/^(-|\d+\.)\s+(.+)$/);
    if (item) {
      const ordered = item[1] !== '-';
      if (list && list.ordered !== ordered) flushList();
      list ??= { items: [], ordered };
      list.items.push(item[2]);
      continue;
    }
    flushList();

    const image = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    const button = trimmed.match(/^\[\[([^\]]+)\]\]\(([^)]+)\)$/); // [[Label]](/link) on its own line is a big button
    if (image) current.push({ kind: 'image', alt: image[1], src: image[2] });
    else if (button) current.push({ kind: 'button', label: button[1], href: button[2] });
    else if (trimmed.startsWith('### ')) {
      const step = trimmed.slice(4).match(/^(?:Bước )?(\d+)\.\s+(.+)$/);
      const name = step ? step[2] : trimmed.slice(4);
      current.push({ kind: 'heading', id: slugify(name), number: step?.[1], title: name });
    } else if (trimmed.startsWith('## ')) {
      const name = trimmed.slice(3);
      const section: Section = { id: slugify(name), title: keepNames(name), blocks: [] };
      sections.push(section);
      current = section.blocks;
    } else if (trimmed.startsWith('# ')) continue;
    else if (trimmed.startsWith('> ')) current.push({ kind: 'quote', text: trimmed.slice(2) });
    else current.push({ kind: 'text', text: trimmed });
  }
  flushList();
  closeFence();

  const words = markdown.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).length;
  return { intro, sections, minutes: Math.max(1, Math.round(words / 220)) };
}

/** "- **Repo của game:** toàn bộ code…" lines above the email box say what the gift holds. */
export function giftParts(blocks: Block[]) {
  const before = blocks.slice(0, blocks.findIndex(block => block.kind === 'gate')).reverse().find(block => block.kind === 'list');
  if (before?.kind !== 'list') return [];
  const parts = before.items.map(item => item.match(/^\*\*(.+?):?\*\*:?\s*(.+)$/)).filter(match => match !== null);
  return parts.length === before.items.length ? parts.map(match => ({ name: match[1], text: match[2] })) : [];
}

/** Phones drop a request now and then, so it tries twice more before giving up. */
async function getText(url: string, triesLeft = 2): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Text not found');
    return await response.text();
  } catch (reason) {
    if (!triesLeft) throw reason;
    await new Promise(resolve => window.setTimeout(resolve, 700));
    return getText(url, triesLeft - 1);
  }
}

const loaded = new Map<string, Promise<string>>();

/** Gets a post's text once per visit. The page and the search share it. */
export function loadText(path: string) {
  let text = loaded.get(path);
  if (!text) {
    text = getText(resolveAsset(path));
    text.catch(() => loaded.delete(path));
    loaded.set(path, text);
  }
  return text;
}
