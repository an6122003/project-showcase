import React from 'react';
import { ArrowLeft, Search as SearchIcon } from 'lucide-react';
import { kolProfile } from './data';
import { Frame, navAction, navLink, navShadow, TopBar } from './Frame';
import { SearchProvider, useSearch } from './search/Search';

/** What every KOL page shares: the frame of the whole site, and the search. */
export function Shell({ children }: { children: React.ReactNode }) {
  return <Frame><SearchProvider>{children}</SearchProvider></Frame>;
}

const LINKS = [
  { id: 'tai-nguyen', label: 'Tài nguyên' },
  { id: 'minh-lam-gi', label: 'Mình làm gì' },
  { id: 'media-kit', label: 'Media kit' },
];

/**
 * Wide screens: one floating bar. `active` is the part of /kol on screen; posts leave it out and link back to /kol.
 * Phones: posts get a back link and the search; /kol has its own bar at the bottom.
 */
export function SiteNav({ active, action }: { active?: string; action?: React.ReactNode }) {
  const search = useSearch();
  const isHome = active !== undefined;
  const to = (id: string) => (isHome ? `#${id}` : `/kol/#${id}`);
  return (
    <TopBar
      name={kolProfile.name}
      home="/kol/"
      links={LINKS.map(link => ({ ...link, href: to(link.id) }))}
      active={active}
      tools={
        <>
          <button type="button" onClick={() => search()} aria-label="Tìm bài viết" aria-keyshortcuts="/" className={`${navLink} ml-1 gap-2 !px-3.5 text-kol-ink/75 hover:text-kol-ink`}>
            <SearchIcon className="size-5" strokeWidth={2.6} />
            <kbd aria-hidden="true" className="rounded-md bg-kol-mist px-2 py-0.5 font-kol text-[0.88rem]">/</kbd>
          </button>
          {action ?? <a href={to('lien-he')} className={navAction}>Liên hệ</a>}
        </>
      }
      phone={!isHome && (
        <>
          <a href="/kol/" className={`group pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-white pl-4 pr-5 text-[1.05rem] font-extrabold tracking-[-0.02em] outline-none focus-visible:ring-4 focus-visible:ring-kol-ink lg:hidden ${navShadow}`}>
            <ArrowLeft className="size-4.5" strokeWidth={2.6} />
            {kolProfile.name}
          </a>
          <button type="button" onClick={() => search()} aria-label="Tìm bài viết" className={`pointer-events-auto flex size-12 items-center justify-center rounded-full bg-white outline-none focus-visible:ring-4 focus-visible:ring-kol-ink lg:hidden ${navShadow}`}>
            <SearchIcon className="size-5.5" strokeWidth={2.6} />
          </button>
        </>
      )}
    />
  );
}
