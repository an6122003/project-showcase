import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import sizes from 'virtual:picture-sizes';
import { resolveAsset } from './data';

/** The photos of An in public/kol/an, cut out on a transparent background. */
export type CutoutName = 'confident' | 'peace' | 'point' | 'present' | 'thumbs' | 'wave';

/** The webp is for browsers from before 2022. */
export function Cutout({ name, alt, eager = false, ...props }: { name: CutoutName; alt: string; eager?: boolean } & HTMLMotionProps<'img'>) {
  const file = `/kol/an/${name}`;
  return (
    <picture className="contents">
      {/* Hidden, or a grid around the photo would give the source a cell of its own. */}
      <source srcSet={resolveAsset(`${file}.avif`)} type="image/avif" className="hidden" />
      <motion.img src={resolveAsset(`${file}.webp`)} alt={alt} {...sizes[`${file}.webp`]} loading={eager ? 'eager' : 'lazy'} draggable={false} {...props} />
    </picture>
  );
}
