import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import sizes from 'virtual:picture-sizes';
import { resolveAsset } from './data';

/** The decoration objects in public/kol/art: a webp each, cut out on a transparent background. */
export type ArtName = string;
const fileOf = (name: ArtName) => `/kol/art/${name}.webp`;
export const hasArt = (name: ArtName) => fileOf(name) in sizes;

/** One object. It is decoration, so screen readers skip it. */
export function Art({ name, className = '', eager = false }: { name: ArtName; className?: string; eager?: boolean }) {
  if (!hasArt(name)) return null;
  return <img src={resolveAsset(fileOf(name))} alt="" {...sizes[fileOf(name)]} draggable={false} loading={eager ? 'eager' : 'lazy'} className={`h-auto select-none ${className}`} />;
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
  if (!hasArt(name)) return null;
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
