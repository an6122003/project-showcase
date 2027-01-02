import React, { useEffect } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { Cutout } from '../kol/Cutout';
import { kolProfile } from '../kol/data';
import { SocialLinks } from '../kol/Frame';
import { ACCENT_CLIP, EASE_OUT } from '../kol/motion';
import { hero, mail, updated } from './data';

const TITLE = (
  <>
    Kể chuyện <br className="lg:hidden" />công nghệ <br className="max-lg:hidden" />theo <br className="lg:hidden" />cách <span className="text-kol-butter">ai cũng <br />muốn xem.</span>
  </>
);

/** A sheet of paper in the folder. It comes out further as the page scrolls. */
function Paper({ value, label, tone, turn, delay, rise, className }: { value: string; label: string; tone: string; turn: number; delay: number; rise: MotionValue<number>; className: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={`absolute ${className}`} style={{ y: rise }}>
      <motion.div
        className={`h-full rounded-[1.4rem] p-3 text-kol-ink shadow-[0_18px_44px_-20px_rgba(14,27,77,0.6)] sm:p-5 lg:rounded-[1.75rem] ${tone}`}
        initial={reduced ? false : { y: '75%', rotate: 0 }}
        animate={{ y: 0, rotate: turn }}
        transition={{ type: 'spring', stiffness: 90, damping: 13, delay }}
      >
        <p className="whitespace-nowrap text-[min(1.65rem,6.9cqw)] font-black leading-none tracking-[-0.05em] sm:text-[2.2rem] lg:text-[clamp(1.65rem,2.6cqw,2.35rem)]">{value}</p>
        <p className="mt-1.5 text-balance text-[0.95rem] font-bold leading-[1.15] tracking-[-0.01em] sm:mt-2 sm:text-[1.1rem]">{label}</p>
      </motion.div>
    </motion.div>
  );
}

/** A folder: the papers and An come out of it, and its front holds what An does and the ways in. */
export function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const x = useSpring(0, { stiffness: 55, damping: 16 });
  const width = useSpring(reduced ? 106 : 62, { stiffness: 60, damping: 13 });
  const type = useMotionTemplate`"wdth" ${width}`;
  const rise = useTransform(scrollY, [0, 600], [0, reduced ? 0 : -80]);
  const sink = useTransform(scrollY, [0, 600], [0, reduced ? 0 : 40]);
  // An and the papers lean the same way, An a little further, so that nobody covers the numbers.
  const near = useTransform(x, at => at * -14);
  const far = useTransform(x, at => at * -6);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => width.set(106), 350);
    return () => window.clearTimeout(timer);
  }, [reduced, width]);

  const show = (order: number) => ({
    initial: reduced ? false : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: 0.55 + order * 0.1, ease: EASE_OUT },
  });
  const button = 'group inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[1.05rem] font-extrabold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink max-sm:w-full';

  return (
    <header
      id="top"
      onPointerMove={event => event.pointerType === 'mouse' && !reduced && x.set(window.innerWidth < 1024 ? 0 : (event.clientX / window.innerWidth) * 2 - 1)}
      className="relative overflow-hidden bg-kol-blue [container-type:inline-size] lg:sticky lg:top-0 lg:h-[min(calc(100svh-4rem),58rem)] lg:min-h-[38rem]"
    >
      <div className="isolate lg:h-full lg:[--front:max(17.5rem,36cqh)] lg:[container-type:size]">
        {/* The back of the folder. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-30 hidden h-[calc(var(--front)+6.5rem)] rounded-t-[3rem] bg-kol-blue-deep lg:block" />

        <div className="relative mx-auto max-w-[90rem] lg:absolute lg:inset-0">
          {/* Wide: as large as the room between the nav and the tab of the folder allows, and clear of the waving hand. */}
          <h1 className="px-5 pt-24 text-[min(10.8cqw,6rem)] font-black leading-[0.98] tracking-[-0.05em] text-white lg:absolute lg:bottom-[calc(var(--front)+5rem)] lg:left-12 lg:top-24 lg:flex lg:items-center lg:p-0 lg:text-[min(5.1cqw,calc((100cqh-var(--front)-11rem)/2.95),4.6rem)]">
            <motion.span className="block whitespace-nowrap" style={{ fontVariationSettings: type }}>{TITLE}</motion.span>
          </h1>

          {/* Phones: the folder cuts An off at the foot, and the papers may rise above this box. */}
          <div className="relative -z-10 mt-4 h-[19rem] max-lg:[clip-path:inset(-9rem_0_0_0)] sm:h-[25rem] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
            <motion.div style={{ x: far }} className="absolute inset-0 -z-10">
              <Paper {...hero.papers[0]} tone="bg-white" turn={-6} delay={0.75} rise={rise} className="right-[calc(50%+1.8rem)] top-0 h-80 w-[min(9.2rem,37.5cqw)] sm:right-[calc(50%+3rem)] sm:h-[30rem] sm:w-[14rem] lg:bottom-[calc(var(--front)-5rem)] lg:left-[34.5%] lg:right-auto lg:top-auto lg:h-[calc(min(12.5rem,20cqh)+5rem)] lg:w-[min(17cqw,15.5rem)]" />
              <Paper {...hero.papers[1]} tone="bg-kol-butter" turn={5} delay={0.9} rise={rise} className="-top-4 left-[calc(50%+2.9rem)] h-80 w-[min(8.2rem,33.5cqw)] sm:left-[calc(50%+6rem)] sm:top-0 sm:h-[30rem] sm:w-[14rem] lg:bottom-[calc(var(--front)-5rem)] lg:left-[48.5%] lg:top-auto lg:h-[calc(min(12.5rem,20cqh)+5rem)] lg:w-[min(17cqw,15.5rem)]" />
            </motion.div>
            <motion.div style={{ x: near, y: sink }} className="absolute -bottom-28 left-1/2 flex h-[25rem] w-0 items-end justify-center sm:-bottom-36 sm:h-[33rem] lg:bottom-0 lg:left-[77%] lg:h-[var(--an)] lg:[--an:min(84cqh,46cqw,47rem)]">
              <Cutout name="wave" alt="An À Ha mỉm cười và vẫy tay chào" eager fetchPriority="high" className="h-full w-auto max-w-none origin-bottom" initial={reduced ? false : { y: '55%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.2, ease: EASE_OUT }} />
              <motion.p
                className="absolute left-[calc(var(--an)*0.165)] top-[calc(var(--an)*0.03)] hidden w-[10.5rem] origin-bottom-left rounded-[1.5rem] rounded-bl-[0.3rem] bg-white px-4.5 py-4 text-[1.1rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-kol-ink xl:block"
                initial={reduced ? false : { opacity: 0, scale: 0.3, rotate: -12 }}
                animate={{ opacity: 1, scale: 1, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 1.5 }}
              >
                {hero.bubble}
              </motion.p>
            </motion.div>
          </div>
        </div>

        {/* The front of the folder, with its tab. */}
        <motion.div
          className="relative bg-[#9CC7FF] text-kol-ink max-lg:pt-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[var(--front)] lg:rounded-tr-[3rem] lg:pt-9"
          initial={reduced ? false : { y: 46 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: EASE_OUT }}
        >
          <p className="absolute bottom-[calc(100%-1px)] left-0 flex h-13 items-center whitespace-nowrap rounded-tl-[2rem] bg-[#9CC7FF] pl-5 pr-3 pt-1.5 text-[1.15rem] font-black tracking-[-0.045em] [font-stretch:110%] lg:h-16 lg:rounded-tl-[3rem] lg:pl-[max(3rem,calc((100cqw-90rem)/2+3rem))] lg:pr-6 lg:pt-2 lg:text-[1.4rem]">
            <span aria-hidden="true" className="mr-2.5 inline-block h-[0.62em] w-[0.95em] bg-kol-blue" style={{ clipPath: ACCENT_CLIP }} />
            {hero.folder}
            <span aria-hidden="true" className="absolute left-[calc(100%-1px)] top-0 h-full w-7 bg-[#9CC7FF] [clip-path:polygon(0_0,100%_100%,0_100%)] lg:w-9" />
          </p>
          <div className="mx-auto max-w-[90rem] px-5 pb-20 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:px-12 lg:pb-0">
            <div>
              <motion.p {...show(0)} className="max-w-[41rem] text-pretty text-[1.15rem] font-semibold leading-relaxed lg:text-[1.2rem] lg:leading-[1.5]">{hero.intro}</motion.p>
              <motion.div {...show(1)} className="mt-6 flex flex-wrap gap-2.5">
                <a href={mail()} className={`${button} bg-kol-blue text-white hover:bg-kol-blue-deep`}>
                  Gửi brief cho An
                  <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
                </a>
                <a href="#audience" className={`${button} bg-white hover:bg-kol-mist`}>
                  Xem số liệu
                  <ArrowDown className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-1" />
                </a>
              </motion.div>
            </div>
            <motion.div {...show(2)} className="max-lg:mt-8 max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:justify-between max-lg:gap-4 lg:text-right">
              <p className="leading-snug"><span className="block text-[1.5rem] font-black tracking-[-0.045em] [font-stretch:112%] lg:text-[1.9rem]">{kolProfile.name}</span><span className="text-[1.05rem] font-bold">{hero.role}</span></p>
              <SocialLinks className="lg:mt-5" />
              <p className="text-[0.98rem] max-lg:w-full lg:mt-4">Cập nhật {updated}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
