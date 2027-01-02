import React, { useRef, useState } from 'react';
import { MotionConfig, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { socials } from './data';
import { EASE_OUT } from './motion';

/** What every page shares: language, type, and calm motion for people who ask for it. */
export function Frame({ lang = 'vi', children }: { lang?: string; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div lang={lang} className="min-h-screen bg-white font-kol text-kol-ink antialiased [word-spacing:0.06em] selection:bg-kol-butter selection:text-kol-ink">{children}</div>
    </MotionConfig>
  );
}

/** The column everything stands in. Sizes in `cqw` inside it follow its width. */
export const PAGE = 'mx-auto max-w-[90rem] px-5 [container-type:inline-size] lg:px-12';

/** One part of a page: a sheet with round shoulders that slides over the part before it. */
export function Sheet({ id, label, tone = 'bg-white', className = '', children }: { id?: string; label?: string; tone?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-label={label} className={`relative -mt-9 scroll-mt-0 rounded-t-[2.25rem] pb-28 pt-14 lg:-mt-12 lg:rounded-t-[3rem] lg:pb-36 lg:pt-24 ${tone} ${className}`}>
      <div className={PAGE}>{children}</div>
    </section>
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

export const navShadow = 'shadow-[0_14px_40px_-14px_rgba(14,27,77,0.45)]';
export const navLink = 'relative flex h-12 items-center rounded-full px-4 text-[1rem] font-bold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-blue';
export const navAction = 'ml-1 flex h-12 items-center rounded-full bg-kol-blue px-6 text-[1rem] font-extrabold text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink';

/**
 * Wide screens: one floating bar that steps aside while the page scrolls down. `active` is the link of the part on screen.
 * `phone` is what small screens show in its place.
 */
export function TopBar({ name, home, links, active, tools, phone }: {
  name: string;
  home: string;
  links: Array<{ id: string; label: string; href: string }>;
  active?: string;
  tools?: React.ReactNode;
  phone?: React.ReactNode;
}) {
  const [isAside, comeBack] = useStepAside();
  const reduced = useReducedMotion();
  return (
    <motion.nav
      aria-label={name}
      onFocus={comeBack}
      className="pointer-events-none fixed left-0 right-[var(--gap,0px)] top-0 z-50 flex justify-between px-4 pt-4 lg:justify-center lg:pt-5"
      initial={reduced ? false : { y: -110 }}
      animate={{ y: isAside ? -110 : 0 }}
      transition={{ duration: 0.55, ease: EASE_OUT }}
    >
      <div className={`pointer-events-auto hidden h-16 items-center rounded-full bg-white p-2 lg:flex ${navShadow}`}>
        <a href={home} className="mr-3 flex h-12 items-center whitespace-nowrap rounded-full pl-5 pr-3 text-[1.3rem] font-black tracking-[-0.045em] outline-none [font-stretch:112%] focus-visible:ring-4 focus-visible:ring-kol-blue">{name}</a>
        {links.map(({ id, label, href }) => (
          <a key={id} href={href} aria-current={active === id || undefined} className={`${navLink} ${active === id ? 'text-kol-ink' : 'text-kol-ink/75 hover:text-kol-ink'}`}>
            {active === id && <motion.span layoutId="nav-mark" aria-hidden="true" className="absolute inset-0 rounded-full bg-kol-sky" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span className="relative">{label}</span>
          </a>
        ))}
        {tools}
      </div>
      {phone}
    </motion.nav>
  );
}

export type Social = Pick<(typeof socials)[number], 'label' | 'href' | 'icon'>;

export function SocialLinks({ links = socials, className = '', tone = 'bg-white text-kol-ink hover:text-kol-blue' }: { links?: Social[]; className?: string; tone?: string }) {
  // More than five only fit in one row on a phone when they are a little smaller.
  const many = links.length > 5;
  return (
    <ul className={`flex flex-wrap gap-2.5 ${many ? 'max-sm:gap-1.5' : ''} ${className}`}>
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a href={href} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })} aria-label={label} className={`flex size-14 items-center justify-center ${many ? 'max-sm:size-12' : ''} rounded-full outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-butter ${tone}`}>
            <Icon className="size-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
