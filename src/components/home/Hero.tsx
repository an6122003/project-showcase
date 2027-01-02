import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, transform, type MotionValue } from 'motion/react';
import { FloatingArt } from '../kol/Art';
import { Cutout } from '../kol/Cutout';
import { resolveAsset } from '../kol/data';
import { SocialLinks } from '../kol/Frame';
import { EASE_OUT } from '../kol/motion';
import { useWide } from '../kol/useWide';
import { hero, links, person } from './data';

/** A piece of the pipeline behind the latest build. */
const CODE = `async function processArticle(sourceId) {
  const rawData = await fetchSource(sourceId);
  const metrics = await analyzeCost(rawData.length);

  // Cost-aware multi-LLM routing
  const model = router.selectOptimal(metrics);
  const optimized = await model.generate(rawData);

  await publishToHeadlessCMS({
    content: optimized,
    seoTags: generateSEOMetadata(optimized),
  });

  return { status: 'success' };
}`.split('\n');

/** The questions behind a feature, as notes on a wall. Each has its place in a box of 100 by 70. */
const NOTES = [
  { text: 'Who is it for?', tone: 'bg-kol-pink', turn: -5, left: 2, top: 8 },
  { text: 'What hurts today?', tone: 'bg-kol-butter', turn: 4, left: 58, top: 0 },
  { text: 'What is the smallest fix?', tone: 'bg-kol-mint', turn: -3, left: 11, top: 56 },
  { text: 'Did it work?', tone: 'bg-white', turn: 5, left: 65, top: 62 },
];
const ROUTE = 'M20 18 C38 2 52 6 76 12 C104 22 36 26 30 46 C32 62 58 46 80 52';

const note = 'absolute rounded-[1.1rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-kol-ink shadow-[0_16px_34px_-16px_rgba(14,27,77,0.5)]';
const land = (turn: number, delay: number, reduced: boolean | null) => ({
  initial: reduced ? false : { opacity: 0, scale: 0.5, rotate: turn * 4 },
  animate: { opacity: 1, scale: 1, rotate: turn },
  transition: { type: 'spring', stiffness: 190, damping: 15, delay },
} as const);

/** "Why", on the right of the seam. */
function Notes({ drift }: { drift: MotionValue<number> }) {
  const reduced = useReducedMotion();
  return (
    <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: drift }}>
      <div className="absolute right-[2.5%] top-[max(6rem,14%)] aspect-[10/7] w-[min(27.5cqw,27rem,(44cqh-6rem)/0.7)] [container-type:inline-size] max-lg:hidden">
        <svg viewBox="0 0 100 70" className="absolute inset-0 size-full overflow-visible">
          <mask id="route"><motion.path d={ROUTE} fill="none" stroke="#fff" strokeWidth="4" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.3, ease: 'easeInOut' }} /></mask>
          <path d={ROUTE} fill="none" stroke="#2A62FF" strokeWidth="0.75" strokeLinecap="round" strokeDasharray="1.7 2.1" mask="url(#route)" />
        </svg>
        {NOTES.map(({ text, tone, turn, left, top }, index) => (
          <motion.span key={text} className={`${note} w-[36cqw] p-[4cqw] pb-[7cqw] text-[4.9cqw] ${tone}`} style={{ left: `${left}%`, top: `${top}%` }} {...land(turn, 1.2 + index * 0.22, reduced)}>{text}</motion.span>
        ))}
      </div>
      <motion.span className={`${note} right-[13%] top-[13%] w-[6.6rem] bg-kol-pink p-3 pb-4 text-[0.95rem] lg:hidden`} {...land(5, 1.3, reduced)}>{NOTES[0].text}</motion.span>
    </motion.div>
  );
}

/** "How", on the left of the seam: code from the latest build, written line by line. */
function Code({ drift }: { drift: MotionValue<number> }) {
  const reduced = useReducedMotion();
  return (
    <motion.div aria-hidden="true" style={{ x: drift }} className="absolute left-4 top-[18%] h-[34%] overflow-hidden whitespace-pre font-mono text-[0.6rem] leading-[1.8] text-white/50 [mask-image:linear-gradient(#000_40%,transparent)] lg:left-12 lg:top-[max(11.75rem,26%)] lg:h-[calc(44cqh-12.2rem)] lg:text-[0.82rem] xl:text-[0.9rem]">
      {CODE.map((line, index) => (
        <motion.div key={index} initial={reduced ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.6 + index * 0.06, ease: EASE_OUT }}>{line || ' '}</motion.div>
      ))}
    </motion.div>
  );
}

/** What An shipped last, with its picture. It leads to the project below. */
function Latest({ className = '' }: { className?: string }) {
  return (
    <a href={`#${hero.latest.project}`} className={`group flex items-center gap-3.5 rounded-[1.5rem] bg-white p-2 pr-5 text-kol-ink outline-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-kol-butter ${className}`}>
      <img src={resolveAsset(`/projects/${hero.latest.project}/cover.webp`)} alt="" width={1400} height={873} className="h-14 w-20 shrink-0 rounded-[1.1rem] object-cover object-left-top" />
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-[0.9rem] font-bold text-kol-blue-deep">
          <span aria-hidden="true" className="relative flex size-2.5"><span className="absolute inset-0 animate-ping rounded-full bg-kol-blue/60 motion-reduce:hidden" /><span className="relative size-2.5 rounded-full bg-kol-blue" /></span>
          {hero.latest.label}
        </span>
        <span className="mt-0.5 block max-w-[13rem] text-balance text-[0.98rem] font-extrabold leading-[1.15] tracking-[-0.02em]">{hero.latest.name}</span>
      </span>
    </a>
  );
}

const button = 'group inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[1.05rem] font-extrabold outline-none transition-colors duration-300 focus-visible:ring-4';

function Actions({ onOpenCv, onShowProducts, isOnWhite = false }: { onOpenCv: () => void; onShowProducts: () => void; isOnWhite?: boolean }) {
  return (
    <>
      <button type="button" onClick={onOpenCv} aria-haspopup="dialog" className={`${button} max-sm:w-full ${isOnWhite ? 'bg-kol-blue text-white hover:bg-kol-blue-deep focus-visible:ring-kol-ink' : 'bg-white text-kol-ink hover:bg-kol-mist focus-visible:ring-kol-butter'}`}>
        View my CV
        <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
      </button>
      <a href="#projects" onClick={onShowProducts} className={`${button} max-sm:w-full ${isOnWhite ? 'bg-kol-mist text-kol-ink hover:bg-kol-sky focus-visible:ring-kol-blue' : 'bg-kol-ink text-white hover:bg-[#1A2B6B] focus-visible:ring-kol-butter'}`}>
        Explore product work
        <ArrowDown className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-1" />
      </a>
    </>
  );
}

/** Archivo's narrowest and widest setting, and how wide "How." is at each, in em. */
const [NARROW, WIDE] = [62, 124];
const [NARROW_EM, WIDE_EM] = [1.56, 2.99];

/** How far "How." may stretch: up to An's arm, and on phones up to the line on the other side. */
function useRoom(isWide: boolean) {
  const title = useRef<HTMLHeadingElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const most = useMotionValue(NARROW);

  useEffect(() => {
    const measure = () => {
      if (!title.current || !word.current || !line.current || !photo.current) return;
      const em = parseFloat(getComputedStyle(word.current).fontSize);
      // The full stop is a quarter of an em, and stands at the height where the arm has already turned away.
      const room = isWide
        ? photo.current.offsetLeft - title.current.offsetLeft + em / 4
        : title.current.offsetWidth - line.current.offsetWidth - 14;
      const share = (room / em - NARROW_EM) / (WIDE_EM - NARROW_EM);
      most.set(NARROW + Math.max(0, Math.min(1, share)) * (WIDE - NARROW));
    };
    const observer = new ResizeObserver(measure);
    [title.current, line.current, photo.current].forEach(part => part && observer.observe(part));
    return () => observer.disconnect();
  }, [isWide, most]);

  return { title, word, line, photo, most };
}

/**
 * An stands on the seam between "How" and "Why". The seam leans away from the pointer, and the word on that side
 * stretches wide while the other one narrows. On phones, a tap on either side does the same.
 */
export function Hero({ onOpenCv, onShowProducts }: { onOpenCv: () => void; onShowProducts: () => void }) {
  const reduced = useReducedMotion();
  const isWide = useWide();
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  // -1 is all How, 1 is all Why.
  const lean = useMotionValue(0);
  const smooth = useSpring(lean, { stiffness: 58, damping: 15 });
  const arrive = useMotionValue(reduced ? 0 : 75);
  const isTaken = useRef(false);

  const reach = isWide ? 8 : 15;
  const slant = isWide ? 8 : 21;
  const band = isWide ? 5.5 : 13;
  const seam = useTransform(() => 50 - band / 2 - smooth.get() * reach + arrive.get());
  const top = useTransform(seam, at => at - slant);
  const bottom = useTransform(seam, at => at + slant);
  const how = useMotionTemplate`polygon(0 0, ${top}% 0, ${bottom}% 100%, 0 100%)`;
  const edge = useMotionTemplate`polygon(calc(${top}% - 1px) 0, calc(${top}% + ${band}%) 0, calc(${bottom}% + ${band}%) 100%, calc(${bottom}% - 1px) 100%)`;
  const { title, word, line, photo, most } = useRoom(isWide);
  const howWidth = useTransform(() => {
    const rest = Math.min(87, NARROW + (most.get() - NARROW) * 0.75);
    return transform(smooth.get(), [-1, 0.2, 1], [most.get(), rest, NARROW]);
  });
  const whyWidth = useTransform(smooth, at => 93 + at * 31);
  const howType = useMotionTemplate`"wdth" ${howWidth}`;
  const whyType = useMotionTemplate`"wdth" ${whyWidth}`;
  const drift = useTransform(smooth, at => at * -18);
  const photoY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : 70]);

  // The seam sweeps in, leans to How, then to Why, and rests near the middle.
  useEffect(() => {
    if (reduced) return;
    const sweep = animate(arrive, 0, { duration: 1.25, delay: 0.1, ease: EASE_OUT });
    lean.set(-1);
    const turns = [[1, 1500], [0.2, 3100]].map(([at, ms]) => window.setTimeout(() => !isTaken.current && lean.set(at), ms));
    return () => {
      sweep.stop();
      turns.forEach(window.clearTimeout);
    };
  }, [arrive, lean, reduced]);

  const leanTo = (clientX: number) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box || reduced) return;
    isTaken.current = true;
    lean.set(Math.max(-1, Math.min(1, ((clientX - box.left) / box.width - 0.5) * 2.6)));
  };
  const rise = (order: number) => ({
    initial: reduced ? false : { opacity: 0, y: 34 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: 0.45 + order * 0.1, ease: EASE_OUT },
  });
  const small = 'block whitespace-nowrap text-[1.02rem] font-bold leading-tight tracking-[-0.02em] lg:text-[clamp(1.35rem,2vw,1.9rem)]';
  const big = 'block whitespace-nowrap text-[min(18.8cqw,18cqh)] font-black leading-[0.86] tracking-[-0.05em] lg:text-[min(13cqw,24cqh,13rem)]';

  return (
    <header
      id="top"
      ref={ref}
      onPointerMove={event => event.pointerType === 'mouse' && leanTo(event.clientX)}
      onPointerDown={event => event.pointerType !== 'mouse' && leanTo(event.clientX)}
      onPointerLeave={event => event.pointerType === 'mouse' && lean.set(0.2)}
      className="relative overflow-hidden bg-kol-blue text-white [container-type:inline-size] lg:sticky lg:top-0 lg:h-[min(calc(100svh-4rem),58rem)] lg:min-h-[38rem]"
    >
      <div className="relative isolate h-[70svh] max-h-[800px] min-h-[450px] overflow-hidden bg-[#9CC7FF] [container-type:size] lg:h-full lg:max-h-none">
        <Notes drift={drift} />
        <motion.div className="absolute inset-0 bg-kol-blue" style={{ clipPath: how }}><Code drift={drift} /></motion.div>
        <motion.div aria-hidden="true" className="absolute inset-0 bg-white" style={{ clipPath: edge }} />

        {/* The technology in one hand, the direction in the other. */}
        <motion.div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-full items-end justify-center" style={{ y: photoY }}>
          <motion.div ref={photo} className="relative aspect-[858/1300] h-[92%] shrink-0 origin-bottom lg:h-[86%]" initial={reduced ? false : { y: 90, scale: 1.06 }} animate={{ y: 0, scale: 1 }} transition={{ duration: 1.15, ease: EASE_OUT }}>
            <Cutout name="present" alt="Portrait of An Nguyen" eager fetchPriority="high" className="size-full max-w-none" />
            <FloatingArt name="compass" eager depth={0.6} turn={5} delay={1.9} className="absolute left-[75%] top-[14.5%] w-[24%]" />
            <FloatingArt name="chip" eager depth={0.5} turn={4} delay={1.1} className="absolute left-[44%] top-[46%] w-[22%]" />
          </motion.div>
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-linear-to-t from-kol-blue from-16% via-kol-blue/75 via-46% to-transparent lg:hidden" />

        <h1 ref={title} className="absolute inset-x-5 bottom-5 flex items-end justify-between lg:inset-x-12 lg:bottom-[max(11.5rem,25%)]">
          <motion.span {...rise(0)} className="block">
            <span className={small}>Building the </span>
            <motion.span ref={word} className={big} style={{ fontVariationSettings: howType }}>How. </motion.span>
          </motion.span>
          <motion.span {...rise(1)} className="block text-right max-lg:text-kol-butter lg:text-kol-ink">
            <span ref={line} className={`${small} ml-auto w-max max-lg:text-white`}>Obsessing over the </span>
            <motion.span className={big} style={{ fontVariationSettings: whyType }}>Why.</motion.span>
          </motion.span>
        </h1>

        {/* Wide screens: each half says its part below its word, and An stands behind a podium with the ways in. */}
        <motion.div {...rise(5)} className="absolute left-12 top-[max(6rem,13%)] hidden lg:block"><Latest /></motion.div>
        <div className="absolute inset-x-12 bottom-0 hidden h-[max(11.5rem,25%)] justify-between pt-8 text-[1.15rem] font-bold leading-snug lg:flex xl:text-[1.25rem]">
          <motion.p {...rise(2)} className="w-[13rem] text-pretty xl:w-[17rem]">{hero.how}</motion.p>
          <motion.p {...rise(3)} className="w-[13rem] text-pretty text-right text-kol-ink xl:w-[17rem]">{hero.why}</motion.p>
        </div>
        <div className="absolute inset-x-0 bottom-20 hidden justify-center lg:flex">
          <motion.div {...rise(4)} className="flex items-center gap-2 rounded-full bg-white p-2 text-kol-ink min-[94rem]:pl-7 shadow-[0_24px_60px_-20px_rgba(14,27,77,0.55)]">
            <p className="mr-5 hidden text-[0.95rem] font-semibold leading-tight min-[94rem]:block"><span className="block text-[1.15rem] font-black tracking-[-0.03em]">{person.name}</span>{person.role}</p>
            <Actions onOpenCv={onOpenCv} onShowProducts={onShowProducts} isOnWhite />
          </motion.div>
        </div>
      </div>

      {/* Phones */}
      <div className="px-5 pb-20 pt-5 lg:hidden">
        <motion.p {...rise(2)} className="text-balance text-[clamp(1.55rem,7.1cqw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.03em]">{hero.how} {hero.why}</motion.p>
        <motion.div {...rise(3)} className="mt-6 flex flex-wrap gap-2.5"><Actions onOpenCv={onOpenCv} onShowProducts={onShowProducts} /></motion.div>
        <motion.div {...rise(4)} className="mt-7 flex flex-wrap items-center justify-between gap-5">
          <p className="text-[1rem] leading-tight"><span className="block text-[1.3rem] font-black tracking-[-0.035em]">{person.name}</span>{person.role}</p>
          <SocialLinks links={links.slice(0, 3)} tone="bg-white/15 hover:bg-white/30" />
        </motion.div>
        <motion.div {...rise(5)}><Latest className="mt-7" /></motion.div>
      </div>
    </header>
  );
}
