import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CornerDownRight, Search as SearchIcon, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Art } from '../Art';
import { loadText } from '../blog/post';
import { AccentSwap, EASE_OUT, WIPE_CLOSED, WIPE_OPEN } from '../motion';
import { openPanel } from '../openPanel';
import { PostCover } from '../PostCover';
import { postHref, posts, type KolPost } from '../posts';
import { find, toDoc, type Doc, type Found, type Piece } from './find';

const SUGGESTIONS = ['100 prompt', 'đua xe', 'taxi Sài Gòn', 'bóng đổ', 'làm video', 'chỉnh ảnh', 'GPU'];
const wholeText = (text: string): Piece[] => [{ text, isMatch: false }];
const everything: Found[] = posts.map(post => ({ post, title: wholeText(post.title), snippet: wholeText(post.description), places: [] }));

const SearchContext = createContext<(query?: string) => void>(() => {});

/** Gives a function that opens the search. Call it straight from a click, or phones won't show their keyboard. */
export const useSearch = () => useContext(SearchContext);

/** The search is kept in the address as "#tim=…", so the phone's back button closes it, and coming back from a post brings the results back. */
function queryInAddress() {
  const match = window.location.hash.match(/^#tim=(.*)$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return '';
  }
}

/** A new step in the history remembers that this page made it, so closing can go back one step without leaving the site. */
function setAddress(how: 'pushState' | 'replaceState', query: string | null) {
  const { pathname, search } = window.location;
  const step = how === 'pushState' ? { isSearch: true } : query === null ? null : window.history.state;
  try {
    window.history[how](step, '', query === null ? pathname + search : `#tim=${encodeURIComponent(query)}`);
  } catch {
    // Some in-app browsers limit this. The search still works without it.
  }
}

function Marked({ pieces }: { pieces: Piece[] }) {
  return <>{pieces.map((piece, index) => (piece.isMatch ? <mark key={index} className="rounded-[0.25em] bg-kol-butter text-inherit [box-decoration-break:clone]">{piece.text}</mark> : piece.text))}</>;
}

function Row({ found, isActive, onShow }: { found: Found; isActive: boolean; onShow: () => void }) {
  const { post } = found;
  const outside = post.href ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <li onPointerEnter={onShow} onFocus={onShow} className={`relative rounded-[1.6rem] transition-colors duration-300 ${isActive ? 'lg:bg-kol-mist' : ''}`}>
      <a href={postHref(post)} {...outside} data-result className="group flex gap-4 rounded-[1.6rem] py-3 outline-none focus-visible:ring-4 focus-visible:ring-kol-blue lg:gap-5 lg:p-3">
        <span className="block aspect-square w-22 shrink-0 self-start overflow-hidden rounded-[1.1rem] lg:aspect-[4/3] lg:w-32">
          <PostCover post={post} />
        </span>
        <span className="min-w-0 flex-1 lg:pr-3 lg:pt-1">
          <span className="block text-balance text-[1.18rem] font-extrabold leading-[1.15] tracking-[-0.02em] lg:text-[1.35rem]">
            <Marked pieces={found.title} />
            {post.href && <ArrowUpRight aria-label="mở trang khác" className="ml-1 inline size-[0.95em] align-[-0.1em] text-kol-blue" strokeWidth={2.6} />}
          </span>
          <span className="mt-1.5 line-clamp-3 text-[0.98rem] leading-snug text-kol-ink/80 lg:line-clamp-2"><Marked pieces={found.snippet} /></span>
        </span>
      </a>
      {found.places.length > 0 && (
        <span className="-mt-0.5 flex flex-wrap gap-2 pb-3 pl-[6.5rem] lg:pl-[10.2rem]">
          {found.places.map(place => (
            <a key={place.id} href={`${postHref(post)}#${place.id}`} data-result className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-kol-sky px-3.5 py-1.5 text-[0.93rem] font-bold leading-tight outline-none transition-colors hover:bg-[#C2DBFF] focus-visible:ring-4 focus-visible:ring-kol-blue">
              <CornerDownRight aria-hidden="true" className="size-3.5 shrink-0 text-kol-blue" strokeWidth={2.8} />
              <span><Marked pieces={place.title} /></span>
            </a>
          ))}
        </span>
      )}
    </li>
  );
}

function Preview({ post }: { post: KolPost }) {
  return (
    <div aria-hidden="true" className="sticky top-0 hidden self-start lg:block">
      <AccentSwap id={post.slug} className="aspect-[5/4] rounded-[2.25rem] bg-kol-sky">
        <span className="block size-full"><PostCover post={post} /></span>
      </AccentSwap>
    </div>
  );
}

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState(() => queryInAddress() ?? '');
  const [isOpen, setIsOpen] = useState(false);
  const [docs, setDocs] = useState<Doc[]>(() => posts.map(post => toDoc(post)));
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  const show = (text: string) => {
    setQuery(text);
    setActive(0);
    setIsOpen(true);
    openPanel(dialog.current);
    input.current?.focus({ preventScroll: true });
  };

  const open = (text = '') => {
    if (dialog.current?.open) return;
    setAddress('pushState', text);
    show(text);
  };

  const hide = () => {
    dialog.current?.close();
    setIsOpen(false);
  };

  const close = () => {
    if (queryInAddress() !== null && window.history.state?.isSearch) {
      window.history.back();
      return;
    }
    setAddress('replaceState', null);
    hide();
  };

  // Opened from the address, and kept in step with the back and forward buttons.
  useEffect(() => {
    const follow = () => {
      const text = queryInAddress();
      if (text === null) hide();
      else show(text);
    };
    if (queryInAddress() !== null) follow();
    window.addEventListener('popstate', follow);
    return () => window.removeEventListener('popstate', follow);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const isTyping = (event.target as Element | null)?.closest?.('input, textarea, select, [contenteditable]');
      const isShortcut = (event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey && !event.altKey);
      if (!isShortcut) return;
      event.preventDefault();
      open();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // The posts' texts load the first time someone searches.
  useEffect(() => {
    if (!isOpen) return;
    let isGone = false;
    Promise.all(posts.map(async post => toDoc(post, post.text ? await loadText(post.text).catch(() => '') : ''))).then(ready => !isGone && setDocs(ready));
    return () => {
      isGone = true;
    };
  }, [isOpen]);

  // Browsers limit how often the address may change, so wait for a pause in the typing.
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => queryInAddress() !== null && setAddress('replaceState', query), 400);
    return () => window.clearTimeout(timer);
  }, [isOpen, query]);

  const found = useMemo(() => find(docs, query), [docs, query]);
  const isAsking = query.trim() !== '';
  const isNothing = isAsking && !found.length;
  const shown = isAsking && !isNothing ? found : everything;
  const activePost = (shown[active] ?? shown[0]).post;

  const type = (text: string) => {
    setQuery(text);
    setActive(0);
  };

  // The arrows walk through the links, so what is chosen is also what the keyboard is on.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const stops = [input.current, ...(dialog.current?.querySelectorAll<HTMLElement>('[data-result]') ?? [])];
    const at = stops.indexOf(document.activeElement as HTMLInputElement);
    const next = stops[at + (event.key === 'ArrowDown' ? 1 : -1)];
    if (!next) return;
    event.preventDefault();
    next.focus();
  };

  return (
    <SearchContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Tìm bài viết"
        onKeyDown={onKeyDown}
        onCancel={event => {
          event.preventDefault();
          close();
        }}
        onClick={event => {
          // A link to a spot on this same page: get out of its way.
          const link = (event.target as Element).closest('a');
          if (link && !link.target && link.pathname === window.location.pathname) hide();
        }}
        className="kol-search fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-kol-ink"
      >
        <motion.div
          className="flex size-full flex-col bg-kol-blue"
          initial={false}
          animate={{ clipPath: isOpen || reduced ? WIPE_OPEN : WIPE_CLOSED }}
          transition={{ duration: isOpen ? 0.6 : 0.35, ease: EASE_OUT }}
        >
          <form
            role="search"
            onSubmit={event => {
              event.preventDefault();
              if (isAsking && found.length) dialog.current?.querySelector<HTMLElement>('[data-result]')?.click();
            }}
            className="mx-auto w-full max-w-[80rem] shrink-0 px-5 pb-5 pt-4 text-white lg:px-12 lg:pb-8 lg:pt-10"
          >
            <div className="flex items-center gap-3 lg:gap-5">
              <SearchIcon aria-hidden="true" className="size-7 shrink-0 lg:size-11" strokeWidth={2.6} />
              <label htmlFor="tim-bai" className="sr-only">Tìm bài viết</label>
              <input
                ref={input}
                id="tim-bai"
                // Not type="search": there, the first Esc only clears the words instead of closing.
                type="text"
                role="searchbox"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={80}
                placeholder="Tìm bài viết"
                value={query}
                onChange={event => type(event.target.value)}
                className="min-h-16 w-full min-w-0 flex-1 appearance-none bg-transparent text-[1.75rem] font-extrabold tracking-[-0.035em] text-white caret-kol-butter outline-none placeholder:text-white/60 lg:min-h-20 lg:text-[3.25rem]"
              />
              <button type="button" onClick={close} aria-label="Đóng" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-kol-ink outline-none transition-transform duration-300 hover:rotate-90 focus-visible:ring-4 focus-visible:ring-kol-butter lg:size-14">
                <X className="size-6" strokeWidth={2.8} />
              </button>
            </div>
            <div className="-mx-5 mt-2 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:mt-4 lg:flex-wrap lg:px-16">
              {SUGGESTIONS.map(text => (
                <button key={text} type="button" onClick={() => { type(text); input.current?.focus({ preventScroll: true }); }} className={`min-h-11 shrink-0 rounded-full px-4.5 text-[1rem] font-bold outline-none transition-colors focus-visible:ring-4 focus-visible:ring-kol-butter ${query === text ? 'bg-kol-butter text-kol-ink' : 'bg-white/18 text-white hover:bg-white/30'}`}>{text}</button>
              ))}
            </div>
          </form>
          <motion.div
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-t-[2rem] bg-white [scrollbar-gutter:stable] lg:rounded-t-[3rem]"
            initial={false}
            animate={{ y: isOpen || reduced ? 0 : 160 }}
            transition={{ duration: isOpen ? 0.8 : 0.35, ease: EASE_OUT }}
          >
            <div className="mx-auto max-w-[80rem] px-5 pb-24 pt-6 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14 lg:px-12 lg:pt-10">
              <div>
                <p role="status" className="text-[1rem] font-bold text-kol-blue-deep lg:px-3">
                  {isNothing ? `Chưa có bài nào về “${query.trim()}”.` : isAsking ? `${found.length} bài` : 'Bài mới nhất'}
                </p>
                {isNothing && (
                  <div className="mt-2 flex items-center gap-5 lg:px-3">
                    <p className="max-w-[26rem] text-pretty text-[1.05rem] leading-relaxed">
                      Nhắn <a href="https://www.instagram.com/anndaynee/" target="_blank" rel="noopener noreferrer" className="font-bold text-kol-blue-deep underline decoration-2 underline-offset-4 outline-none focus-visible:ring-4 focus-visible:ring-kol-blue">@anndaynee</a> để gợi ý chủ đề nha. Trong lúc chờ, bạn xem mấy bài này:
                    </p>
                    <Art name="drawer" className="w-28 shrink-0 lg:w-36" />
                  </div>
                )}
                <ul className="mt-2 space-y-1 lg:mt-3">
                  {shown.map((item, index) => <Row key={item.post.slug} found={item} isActive={item.post === activePost} onShow={() => setActive(index)} />)}
                </ul>
              </div>
              <Preview post={activePost} />
            </div>
          </motion.div>
        </motion.div>
      </dialog>
    </SearchContext.Provider>
  );
}

/** Looks like a search field and opens the search. */
export function SearchField({ label, className = '' }: { label: string; className?: string }) {
  const open = useSearch();
  return (
    <motion.button
      type="button"
      onClick={() => open()}
      whileTap={{ scale: 0.98 }}
      className={`group flex min-h-16 w-full items-center gap-3 rounded-full bg-white pl-6 pr-2 text-left text-[1.08rem] font-semibold text-kol-ink/75 outline-none max-[359px]:pl-5 max-[359px]:text-[1rem] focus-visible:ring-4 focus-visible:ring-kol-butter ${className}`}
    >
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <kbd aria-hidden="true" className="hidden rounded-lg bg-kol-mist px-2.5 py-1 font-kol text-[0.95rem] font-bold text-kol-ink/75 lg:block">/</kbd>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-kol-butter text-kol-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"><SearchIcon className="size-5.5" strokeWidth={2.8} /></span>
    </motion.button>
  );
}
