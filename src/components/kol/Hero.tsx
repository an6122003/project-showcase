import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { FloatingArt, hasArt } from './Art';
import { kolProfile, socials } from './data';
import { ACCENT_CLIP, EASE_OUT } from './motion';
import { Portrait } from './Portrait';
import { SearchField } from './search/Search';

const DROP_AT = 0.95;

function Letter({ char, index, run, children }: { char: string; index: number; run: number; children?: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      key={run}
      className="relative inline-block origin-bottom"
      initial={reduced ? false : { y: '70%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.85, delay: 0.25 + index * 0.07, ease: EASE_OUT }}
    >
      {char}
      {children}
    </motion.span>
  );
}

function Name() {
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  const { scrollY } = useScroll();
  const landed = useSpring(reduced ? 122 : 62, { stiffness: 170, damping: 13, mass: 0.9 });
  // The name narrows as it leaves.
  const width = useTransform(() => Math.min(125, Math.max(62, landed.get() - (reduced ? 0 : Math.min(1, Math.max(0, scrollY.get() / 520)) * 56))));
  const variation = useMotionTemplate`"wdth" ${width}`;

  // The accent lands on the A, and the whole name springs wide.
  useEffect(() => {
    if (reduced) {
      landed.jump(122);
      return;
    }
    landed.jump(62);
    const timer = window.setTimeout(() => landed.set(122), (DROP_AT + 0.28) * 1000);
    return () => window.clearTimeout(timer);
  }, [run, reduced, landed]);

  return (
    <h1
      aria-label={kolProfile.name}
      onClick={() => setRun(value => value + 1)}
      className="cursor-default select-none text-[min(32.5cqw,20svh,12.5rem)] font-black leading-[0.84] tracking-[-0.055em] text-white lg:w-[2.8em] lg:text-[min(10.5cqw,19svh,11rem)]"
    >
      <motion.span aria-hidden="true" className="block whitespace-nowrap" style={{ fontVariationSettings: variation }}>
        <span className="block">
          <Letter char="A" index={0} run={run} />
          <Letter char="n" index={1} run={run} />
        </span>
        <span className="mt-[0.1em] block">
          <Letter char="A" index={2} run={run}>
            <motion.span
              key={`accent-${run}`}
              className="absolute left-[18%] top-[-0.13em] h-[0.2em] w-[0.5em] bg-kol-butter"
              style={{ clipPath: ACCENT_CLIP }}
              initial={reduced ? false : { y: '-90svh', scaleY: 2.4 }}
              animate={{ y: 0, scaleY: 1 }}
              transition={{ delay: DROP_AT, duration: 0.34, ease: [0.55, 0, 0.9, 0.6] }}
            />
          </Letter>
          <span className="inline-block w-[0.16em]" />
          <Letter char="H" index={3} run={run} />
          <Letter char="a" index={4} run={run} />
        </span>
      </motion.span>
    </h1>
  );
}

/** What An does, and the ways in: search, work together, follow. */
function Pitch() {
  const reduced = useReducedMotion();
  const rise = (order: number) => ({
    initial: reduced ? false : { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: 0.38 + order * 0.09, ease: EASE_OUT },
  });
  return (
    <div className={`relative px-5 pt-4 [container-type:inline-size] ${hasArt('scooter') ? 'pb-36' : 'pb-20'} lg:absolute lg:inset-y-0 lg:left-[max(0px,calc((100vw-90rem)/2))] lg:flex lg:w-[min(47vw,45rem)] lg:flex-col lg:justify-center lg:pb-14 lg:pl-12 lg:pr-0 lg:pt-24`}>
      <motion.p {...rise(0)} className="text-balance text-[clamp(1.9rem,8.7cqw,3rem)] font-extrabold leading-[1.05] tracking-[-0.035em] lg:text-[clamp(2.2rem,3.6vw,3.6rem)]">{kolProfile.statement}</motion.p>
      <motion.p {...rise(1)} className="mt-4 max-w-[29rem] text-pretty text-[1.1rem] leading-relaxed lg:mt-5 lg:text-[1.18rem]">{kolProfile.sharing}</motion.p>
      <motion.div {...rise(2)} className="mt-6 max-w-[29rem] lg:mt-8"><SearchField label="Tìm prompt, repo, bài viết" /></motion.div>
      <motion.div {...rise(3)} className="mt-4 flex max-w-[33rem] flex-wrap items-center gap-2.5">
        <a href="#lien-he" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-kol-ink px-7 text-[1.08rem] font-extrabold outline-none transition-colors duration-300 hover:bg-[#1A2B6B] focus-visible:ring-4 focus-visible:ring-kol-butter max-sm:w-full">
          Làm việc với mình
          <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
        </a>
        <ul className="flex gap-2 max-sm:w-full max-sm:justify-between">
          {socials.map(({ label, href, icon: Icon, tone }) => (
            <li key={label} className="max-sm:flex-1">
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`flex h-14 items-center justify-center rounded-full text-kol-ink outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-kol-ink sm:w-14 ${tone}`}>
                <Icon className="size-6" />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

/** Phones: the portrait and name fill the screen, the pitch follows. Wide screens: a slanted split, pitch on the left. */
export function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 90]);
  const markY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -130]);
  const x = useSpring(0, { stiffness: 55, damping: 16 });
  const y = useSpring(0, { stiffness: 55, damping: 16 });
  const pointer = { x, y };

  return (
    <header
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return;
        x.set((event.clientX / window.innerWidth) * 2 - 1);
        y.set((event.clientY / window.innerHeight) * 2 - 1);
      }}
      className="relative overflow-hidden bg-kol-blue text-white lg:sticky lg:top-0 lg:h-[min(calc(100svh-5rem),56rem)] lg:min-h-[38rem]"
    >
      <div className="relative isolate h-[74svh] max-h-[780px] min-h-[440px] overflow-hidden bg-[#9CC7FF] [container-type:inline-size] lg:absolute lg:inset-0 lg:h-full lg:max-h-none">
        {/* The big accent mark. On phones it is behind the portrait; on wide screens it is the seam of the split. */}
        <motion.div className="absolute inset-0 -z-20" style={{ y: markY }}>
          <motion.div
            className="absolute left-[-22%] top-[-14%] h-[132%] w-[185%] bg-white [clip-path:polygon(0_0,37.3%_0,100%_100%,62.7%_100%)] lg:left-0 lg:top-[-20%] lg:h-[150%] lg:w-full lg:[clip-path:polygon(0_0,54%_0,81%_100%,0_100%)]"
            initial={reduced ? false : { x: '-95%' }}
            animate={{ x: 0 }}
            transition={{ duration: 1.1, ease: EASE_OUT }}
          />
          <motion.div
            className="absolute left-0 top-[-20%] hidden h-[150%] w-full bg-kol-blue [clip-path:polygon(0_0,43%_0,70%_100%,0_100%)] lg:block"
            initial={reduced ? false : { x: '-72%' }}
            animate={{ x: 0 }}
            transition={{ duration: 1.1, delay: 0.1, ease: EASE_OUT }}
          />
        </motion.div>

        <motion.div className="absolute inset-x-0 bottom-0 -z-10 flex h-full items-end justify-center lg:left-[76%] lg:right-auto lg:w-0" style={{ y: portraitY }}>
          <Portrait
            className="h-[93%] w-auto max-w-none origin-bottom object-contain lg:h-[90%]"
            initial={reduced ? false : { y: 90, scale: 1.07 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 1.15, ease: EASE_OUT }}
          />
        </motion.div>

        <div className="absolute inset-x-0 bottom-0 -z-10 h-[56%] bg-linear-to-t from-kol-blue from-14% via-kol-blue/70 via-48% to-transparent" />

        <FloatingArt name="coffee" eager pointer={pointer} depth={0.7} turn={4} delay={1.15} className="absolute left-[3%] top-[34%] w-[21%] max-w-32 lg:left-[57.5%] lg:top-[15%] lg:w-[9%] lg:max-w-40" />
        <FloatingArt name="controller" eager pointer={pointer} depth={1} turn={6} delay={1.3} className="absolute right-[3%] top-[9%] w-[25%] max-w-40 lg:right-[2.5%] lg:top-[19%] lg:w-[12.5%] lg:max-w-56" />

        <motion.p
          className="absolute left-5 top-5 w-[7.5rem] text-[0.95rem] font-bold leading-[1.1] tracking-[-0.01em] text-kol-ink lg:hidden"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          {kolProfile.slogan}
        </motion.p>

        <div className="absolute inset-x-0 bottom-0 px-4 pb-5 lg:left-[76.5%] lg:right-auto lg:flex lg:w-0 lg:justify-center lg:px-0 lg:pb-17">
          <Name />
        </div>
      </div>
      <Pitch />
    </header>
  );
}
