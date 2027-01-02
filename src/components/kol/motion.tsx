import React, { useEffect, useRef, useState } from 'react';
import '@fontsource-variable/archivo/wdth.css';
import { AnimatePresence, animate, motion, useInView, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform, useMotionValueEvent, type MotionValue } from 'motion/react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/** The slanted mark over the "À". It drops into the name, and it wipes between pictures and pages. */
export const ACCENT_CLIP = 'polygon(0 0, 46% 0, 100% 100%, 54% 100%)';

/** An opening edge with that same slant, moving left to right. */
export const WIPE_CLOSED = 'polygon(0% 0%, -40% 0%, 0% 100%, 0% 100%)';
export const WIPE_OPEN = 'polygon(0% 0%, 100% 0%, 140% 100%, 0% 100%)';

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Shows one picture at a time. A new one wipes over the old one with the slant of the accent mark. */
export function AccentSwap({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <AnimatePresence initial={false}>
        <motion.span
          key={id}
          className="absolute inset-0 block"
          initial={{ clipPath: WIPE_CLOSED }}
          animate={{ clipPath: WIPE_OPEN }}
          exit={{ opacity: 0.99 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Section title whose letters widen as it scrolls into place. One entry per line. */
export function StretchHeading({ lines, className = '' }: { lines: string[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 1', 'start 0.55'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const width = useTransform(smooth, [0, 1], [62, 108]);
  const variation = useMotionTemplate`"wdth" ${width}`;

  return (
    <h2 ref={ref} className={`text-[clamp(2.2rem,11.7cqw,4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] lg:text-[2.35rem] xl:text-[2.85rem] ${className}`}>
      {lines.map(line => (
        <motion.span
          key={line}
          className="block whitespace-nowrap"
          style={{ fontVariationSettings: reduced ? '"wdth" 108' : variation }}
        >
          {line}{' '}
        </motion.span>
      ))}
    </h2>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** A sentence whose words light up one by one as it scrolls into place. */
export function LitWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.6'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {reduced ? text : words.map((word, index) => <Word key={`${word}-${index}`} word={word} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]} />)}
    </p>
  );
}

const formats: Record<string, Intl.NumberFormat> = {};
/** 14505 as "14.505", or "14,505" on the English pages. */
export const formatNumber = (value: number, locale = 'vi-VN') => (formats[locale] ??= new Intl.NumberFormat(locale, { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions)).format(value);

export function CountUp({ value, duration = 1.6, locale }: { value: number; duration?: number; locale?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, { duration, ease: EASE_OUT, onUpdate: latest => setShown(Math.round(latest)) });
    return () => controls.stop();
  }, [inView, reduced, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{formatNumber(shown, locale)}</span>
      <span className="sr-only">{formatNumber(value, locale)}</span>
    </span>
  );
}

/** Animated cover for a post that has no picture. It scales with its box. */
export function DrawnCover({ name }: { name: string }) {
  const longestWord = Math.max(...name.split(' ').map(word => word.length));
  return (
    <span className="relative flex size-full items-center justify-center overflow-hidden bg-kol-blue [container-type:inline-size]">
      {[1, 0.7, 0.42].map((scale, index) => (
        <motion.span
          key={scale}
          aria-hidden="true"
          className="absolute aspect-square w-[92%] rounded-[22%] bg-white"
          style={{ opacity: 0.12 + index * 0.1 }}
          animate={{ rotate: [index * 8, index * 8 + 90], scale: [scale, scale * 1.08, scale] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', repeatType: 'mirror' }}
        />
      ))}
      <span className="relative text-balance px-[6cqw] text-center font-black leading-[0.95] tracking-[-0.05em] text-white [font-stretch:112%]" style={{ fontSize: `${Math.min(15, 125 / longestWord)}cqw` }}>{name}</span>
    </span>
  );
}

/** True from the first real scroll. Bars at the bottom wait for it, so they never cover the first screen. */
export function useHasScrolled() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', at => at > 24 && setHasScrolled(true));
  return hasScrolled;
}
