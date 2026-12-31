import React, { useRef, useState } from 'react';
import { ArrowLeft, Search as SearchIcon } from 'lucide-react';
import { MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { kolProfile, socials } from './data';
import { EASE_OUT } from './motion';
import { SearchProvider, useSearch } from './search/Search';

/** What every KOL page shares: language, type, search, and calm motion for people who ask for it. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div lang="vi" className="min-h-screen bg-white font-kol text-kol-ink antialiased [word-spacing:0.06em] selection:bg-kol-butter selection:text-kol-ink">
        <SearchProvider>{children}</SearchProvider>
      </div>
    </MotionConfig>
  );
}

/** True while scrolling down the page. Scrolling up, or being near the top, brings the nav back. */
function useStepAside() {
  const { scrollY } = useScroll();
  const [isAside, setIsAside] = useState(false);
  const turn = useRef(0);
  const isDown = useRef(false);
  useMotionValueEvent(scrollY, 'change', y => {
    const before = scrollY.getPrevious() ?? 0;
    if (y > before !== isDown.current) {
      isDown.current = y > before;
      turn.current = before;
    }
    if (y < 120) setIsAside(false);
    else if (Math.abs(y - turn.current) > 24) setIsAside(isDown.current);
  });
  return [isAside, () => setIsAside(false)] as const;
}

const LINKS = [
  { id: 'tai-nguyen', label: 'Tài nguyên' },
  { id: 'minh-lam-gi', label: 'Mình làm gì' },
  { id: 'media-kit', label: 'Media kit' },
];

const navShadow = 'shadow-[0_14px_40px_-14px_rgba(14,27,77,0.45)]';

/**
 * Wide screens: one floating bar. `active` is the part of /kol on screen; posts leave it out and link back to /kol.
 * Phones: posts get a back link and the search; /kol has its own bar at the bottom.
 */
export function SiteNav({ active, action }: { active?: string; action?: React.ReactNode }) {
  const [isAside, comeBack] = useStepAside();
  const search = useSearch();
  const reduced = useReducedMotion();
  const isHome = active !== undefined;
  const link = 'relative flex h-12 items-center rounded-full px-4 text-[1rem] font-bold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-blue';
  return (
    <motion.nav
      aria-label="An À Ha"
      onFocus={comeBack}
      className="pointer-events-none fixed left-0 right-[var(--gap,0px)] top-0 z-50 flex justify-between px-4 pt-4 lg:justify-center lg:pt-5"
      initial={reduced ? false : { y: -110 }}
      animate={{ y: isAside ? -110 : 0 }}
      transition={{ duration: 0.55, ease: EASE_OUT }}
    >
      <div className={`pointer-events-auto hidden h-16 items-center rounded-full bg-white p-2 lg:flex ${navShadow}`}>
        <a href="/kol/" className="mr-3 flex h-12 items-center rounded-full pl-5 pr-3 text-[1.3rem] font-black tracking-[-0.045em] outline-none [font-stretch:112%] focus-visible:ring-4 focus-visible:ring-kol-blue">{kolProfile.name}</a>
        {LINKS.map(({ id, label }) => (
          <a key={id} href={isHome ? `#${id}` : `/kol/#${id}`} aria-current={active === id || undefined} className={`${link} ${active === id ? 'text-kol-ink' : 'text-kol-ink/75 hover:text-kol-ink'}`}>
            {active === id && <motion.span layoutId="nav-mark" aria-hidden="true" className="absolute inset-0 rounded-full bg-kol-sky" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span className="relative">{label}</span>
          </a>
        ))}
        <button type="button" onClick={() => search()} aria-label="Tìm bài viết" aria-keyshortcuts="/" className={`${link} ml-1 gap-2 !px-3.5 text-kol-ink/75 hover:text-kol-ink`}>
          <SearchIcon className="size-5" strokeWidth={2.6} />
          <kbd aria-hidden="true" className="rounded-md bg-kol-mist px-2 py-0.5 font-kol text-[0.88rem]">/</kbd>
        </button>
        {action ?? <a href={isHome ? '#lien-he' : '/kol/#lien-he'} className="ml-1 flex h-12 items-center rounded-full bg-kol-blue px-6 text-[1rem] font-extrabold text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink">Liên hệ</a>}
      </div>
      {!isHome && (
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
    </motion.nav>
  );
}

export function SocialLinks({ className = '', tone = 'bg-white text-kol-ink hover:text-kol-blue' }: { className?: string; tone?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`flex size-14 items-center justify-center rounded-full outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-butter ${tone}`}>
            <Icon className="size-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
