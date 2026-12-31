import React, { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { motion, useAnimate, useReducedMotion } from 'motion/react';
import { Hero } from './kol/Hero';
import { Landing } from './kol/Landing';
import { MediaKitTab } from './kol/MediaKitTab';
import { useReading } from './kol/blog/parts';
import { EASE_IN_OUT, EASE_OUT, useHasScrolled } from './kol/motion';
import { kolPage } from './kol/posts';
import { useSearch } from './kol/search/Search';
import { Shell, SiteNav } from './kol/Shell';

type View = 'home' | 'mediaKit';

const PLACES = ['tai-nguyen', 'minh-lam-gi', 'lien-he'];
const spotInAddress = () => window.location.hash.slice(1);
/** The media kit has its own address, so it can be sent to a brand. The search keeps whatever is behind it. */
const viewFor = (spot: string, now: View): View => (spot === 'media-kit' ? 'mediaKit' : spot.startsWith('tim=') || (spot === 'lien-he' && now === 'mediaKit') ? now : 'home');

/** It waits for the first scroll, so it doesn't cover the opening screen. */
function PhoneBar({ view }: { view: View }) {
  const search = useSearch();
  const isShown = useHasScrolled() || view === 'mediaKit';
  const tabs: Array<{ id: View; label: string; href: string }> = [
    { id: 'home', label: 'Link', href: '#link' },
    { id: 'mediaKit', label: 'Media kit', href: '#media-kit' },
  ];
  return (
    <motion.nav
      aria-label="An À Ha"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center pb-[calc(1rem+env(safe-area-inset-bottom))] lg:hidden"
      initial={{ y: 130 }}
      animate={{ y: isShown ? 0 : 130 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      inert={!isShown}
    >
      <div className="pointer-events-auto flex rounded-full bg-white p-1.5 shadow-[0_12px_36px_-8px_rgba(14,27,77,0.45)]">
        {tabs.map(tab => (
          <a
            key={tab.id}
            href={tab.href}
            aria-current={view === tab.id ? 'page' : undefined}
            className={`relative flex min-h-12 min-w-24 items-center justify-center rounded-full px-5 text-base font-bold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink ${view === tab.id ? 'text-white' : 'text-kol-ink'}`}
          >
            {view === tab.id && <motion.span layoutId="kol-tab" className="absolute inset-0 rounded-full bg-kol-blue" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative">{tab.label}</span>
          </a>
        ))}
        <button type="button" onClick={() => search()} aria-label="Tìm bài viết" className="ml-1 flex size-12 items-center justify-center rounded-full bg-kol-butter outline-none focus-visible:ring-4 focus-visible:ring-kol-ink">
          <Search className="size-5.5" strokeWidth={2.8} />
        </button>
      </div>
    </motion.nav>
  );
}

function Page() {
  const [view, setView] = useState<View>(() => viewFor(spotInAddress(), 'home'));
  // The nav moves at once; the page swaps behind the wipe.
  const [navView, setNavView] = useState(view);
  const [wipe, animateWipe] = useAnimate<HTMLDivElement>();
  const reduced = useReducedMotion();
  const target = useRef(view);
  const isBusy = useRef(false);
  const reading = useReading(view === 'home' ? PLACES : []);

  useEffect(() => {
    const land = (next: View) => {
      setView(next);
      const spot = spotInAddress();
      requestAnimationFrame(() => {
        const place = PLACES.includes(spot) ? document.getElementById(spot) : null;
        if (place) place.scrollIntoView({ behavior: 'instant' });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      });
    };
    const follow = async () => {
      const spot = spotInAddress();
      const next = viewFor(spot, target.current);
      if (next === target.current) {
        if (spot === 'link') window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
        return;
      }
      target.current = next;
      setNavView(next);
      if (isBusy.current) return;
      if (reduced) {
        land(next);
        return;
      }
      isBusy.current = true;
      try {
        // 240% wide with slanted ends, so it covers the page fully at -28.75%.
        await animateWipe(wipe.current, { x: ['-102%', '-28.75%'] }, { duration: 0.5, ease: EASE_IN_OUT });
        land(target.current);
        await new Promise(resolve => window.setTimeout(resolve, 60));
        await animateWipe(wipe.current, { x: '44%' }, { duration: 0.6, ease: EASE_OUT });
      } finally {
        isBusy.current = false;
      }
    };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [animateWipe, reduced, wipe]);

  // Coming from another page to a spot on this one: the page is drawn after the browser looked for it.
  useEffect(() => {
    document.title = kolPage.title;
    document.getElementById(PLACES.find(place => place === spotInAddress()) ?? '')?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <SiteNav active={navView === 'mediaKit' ? 'media-kit' : PLACES[reading] ?? ''} />
      {view === 'home' ? (
        <>
          <Hero />
          <Landing />
        </>
      ) : (
        <MediaKitTab />
      )}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        <div ref={wipe} className="absolute inset-y-0 left-0 w-[240%] bg-kol-blue" style={{ clipPath: 'polygon(0 0, 72% 0, 100% 100%, 28% 100%)', transform: 'translateX(-102%)' }} />
      </div>
      <PhoneBar view={navView} />
    </>
  );
}

export function KolLandingPage() {
  return <Shell><Page /></Shell>;
}
