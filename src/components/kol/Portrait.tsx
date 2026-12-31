import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { resolveAsset } from './data';
import { kolPage } from './posts';

/** An's photo. The webp is for browsers from before 2022. */
export function Portrait(props: HTMLMotionProps<'img'>) {
  return (
    <picture className="contents">
      {/* Hidden, or a grid around the photo would give the source a cell of its own. */}
      <source srcSet={resolveAsset(kolPage.portrait)} type="image/avif" className="hidden" />
      <motion.img src={resolveAsset(kolPage.portraitOld)} alt="Chân dung An À Ha" width={1200} height={1199} {...props} />
    </picture>
  );
}
