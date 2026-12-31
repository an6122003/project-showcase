import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { resolveAsset } from './data';
import { EASE_OUT } from './motion';

/** Decoration objects, cut out on a transparent background. The sizes hold their place while they load. */
const ART: Record<string, { width: number; height: number }> = {};

export type ArtName = string;
export const hasArt = (name: ArtName) => name in ART;

/** One object. It is decoration, so screen readers skip it. */
export function Art({ name, className = '', eager = false }: { name: ArtName; className?: string; eager?: boolean }) {
  const size = ART[name];
  if (!size) return null;
  return <img src={resolveAsset(`/kol/art/${name}.webp`)} alt="" {...size} draggable={false} loading={eager ? 'eager' : 'lazy'} className={`h-auto select-none ${className}`} />;
}

/**
 * An object that hangs in the air: it bobs on its own, follows the pointer a little and drifts as the page scrolls.
 * `depth` is how close it is: higher moves more.
 */
export function FloatingArt({ name, className = '', depth = 1, turn = 5, delay = 0, pointer, eager }: {
  name: ArtName;
  className?: string;
  depth?: number;
  turn?: number;
  delay?: number;
  pointer?: { x: MotionValue<number>; y: MotionValue<number> };
  eager?: boolean;
}) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const x = useTransform(() => (pointer && !reduced ? pointer.x.get() * -16 * depth : 0));
  const y = useTransform(() => (reduced ? 0 : (pointer ? pointer.y.get() * -12 * depth : 0) - (eager ? Math.min(scrollY.get(), 1200) * 0.14 * depth : 0)));
  if (!ART[name]) return null;
  return (
    <motion.div aria-hidden="true" className={`pointer-events-none ${className}`} style={{ x, y }}>
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.4, rotate: turn * 6 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 130, damping: 13, delay }}
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -10 * depth, 0], rotate: [-turn, turn, -turn] }}
          transition={{ duration: 6 + depth, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Art name={name} eager={eager} className="w-full" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export const POP = { duration: 0.8, ease: EASE_OUT } as const;
