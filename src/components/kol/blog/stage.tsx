import React, { useEffect, useRef } from 'react';
import { animate, easeInOut, motion, transform, useAnimate, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform, wrap, type MotionValue } from 'motion/react';
import { resolveAsset } from '../data';
import { EASE_OUT } from '../motion';
import { PostCover } from '../PostCover';
import type { KolPost } from '../posts';
import { useWide } from '../useWide';
import { useGift } from './gift';
import { DeckCard, Split, TONES } from './parts';
import type { CompareBlock } from './post';

// What rises from the bottom of the blue screen of a gift post.

const STEP = 13;

function WheelCard({ index, count, turn, children }: { index: number; count: number; turn: MotionValue<number>; children: React.ReactNode }) {
  const half = (count * STEP) / 2;
  const rotate = useTransform(turn, at => wrap(-half, half, index * STEP + at));
  return (
    <motion.div className="absolute left-1/2 top-9 -ml-[calc(var(--card)/2)] w-[var(--card)]" style={{ rotate, transformOrigin: '50% var(--radius-wheel)' }}>
      <motion.div whileHover={{ y: -24 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>{children}</motion.div>
    </motion.div>
  );
}

/** The prompts as a wheel of cards. It turns by itself, follows a drag, and spins when the gift opens. */
export function Wheel({ cards }: { cards: NonNullable<KolPost['cards']> }) {
  const gift = useGift();
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const onScreen = useInView(box);
  const turn = useMotionValue(0);
  const push = useRef(0);
  const isHeld = useRef(false);
  const around = Array.from({ length: Math.ceil(12 / cards.length) * cards.length }, (_, index) => ({ ...cards[index % cards.length], number: (index % cards.length) + 1 }));

  useAnimationFrame((_, delta) => {
    if (reduced || !onScreen || isHeld.current) return;
    const step = Math.min(delta, 40);
    push.current *= 0.9965 ** step;
    turn.set(turn.get() + (push.current - 0.0024) * step);
  });

  useEffect(() => {
    if (reduced || !gift.openings) return;
    const controls = animate(turn, turn.get() - 150, { duration: 1.7, ease: EASE_OUT });
    return () => controls.stop();
  }, [gift.openings, reduced, turn]);

  const degreesPerPixel = () => STEP / ((box.current?.querySelector<HTMLElement>('[data-card]')?.offsetWidth ?? 200) * 0.92);

  return (
    <motion.div
      ref={box}
      aria-hidden="true"
      onPanStart={() => {
        isHeld.current = true;
        push.current = 0;
      }}
      onPan={(_, info) => turn.set(turn.get() + info.delta.x * degreesPerPixel())}
      onPanEnd={(_, info) => {
        isHeld.current = false;
        push.current = (info.velocity.x / 1000) * degreesPerPixel();
      }}
      initial={reduced ? false : { y: 420, rotate: 24 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ duration: 1.5, delay: 0.15, ease: EASE_OUT }}
      style={{ transformOrigin: '50% var(--radius-wheel)' }}
      className="relative mt-auto h-[17.5rem] cursor-grab touch-pan-y select-none [--card:9.8rem] [--radius-wheel:37rem] active:cursor-grabbing sm:h-[21rem] sm:[--card:12rem] sm:[--radius-wheel:48rem] lg:h-[min(23rem,42svh)] lg:[--card:11.5rem] lg:[--radius-wheel:max(52rem,60vw)]"
    >
      {around.map((card, index) => (
        <WheelCard key={index} index={index} count={around.length} turn={turn}>
          <div data-card><DeckCard number={card.number} name={card.name} crop={card.crop} tone={TONES[index % TONES.length]} isOpen={gift.isOpen} /></div>
        </WheelCard>
      ))}
    </motion.div>
  );
}

const CYCLE = 7.4;
/** Where the seam is at a moment of the cycle: before, over to after, a longer look at that, and back. */
const seamAt = transform([0, 1.1, 2.8, 5.8, CYCLE], [114, 114, -14, -14, 114], { ease: easeInOut });

function FanCard({ pair, place, spread, time }: { pair: CompareBlock; place: number; spread: number; time: MotionValue<number> }) {
  const gift = useGift();
  const reduced = useReducedMotion();
  const [card, animateCard] = useAnimate<HTMLDivElement>();
  const seam = useTransform(() => (reduced ? 50 : seamAt(wrap(0, CYCLE, time.get() - place * 0.55))));
  const picture = (src: string) => <img src={resolveAsset(src)} alt="" draggable={false} className="size-full object-cover" />;

  useEffect(() => {
    if (reduced || !gift.openings) return;
    const controls = animateCard(card.current, { y: [0, -54, 0] }, { duration: 1, delay: 0.1 * (place + 1), ease: 'easeInOut' });
    return () => controls.stop();
  }, [animateCard, card, gift.openings, place, reduced]);

  return (
    <motion.div
      className={`absolute left-1/2 top-9 -ml-[calc(var(--card)/2)] w-[var(--card)] origin-bottom ${place ? '' : 'z-10'}`}
      initial={reduced ? false : { x: '0%', y: 460, rotate: 0 }}
      animate={{ x: `${place * spread}%`, y: place ? 34 : 0, rotate: place * 8 }}
      transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.75, y: { duration: 1.1, delay: 0.15 + Math.abs(place) * 0.08, ease: EASE_OUT } }}
    >
      <div ref={card}>
        <motion.div whileHover={{ y: -22 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} className={`rounded-[1.6rem] p-2 shadow-[0_18px_44px_-16px_rgba(6,20,80,0.6)] lg:rounded-[2rem] lg:p-2.5 ${TONES[place + 1]}`}>
          <span className="relative block aspect-[4/5] overflow-hidden rounded-[1.15rem] bg-kol-ink lg:rounded-[1.5rem]">
            <Split before={picture(pair.before)} after={picture(pair.after)} seam={seam} slant={10} />
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

/** A post's before and after pictures as three cards. They rise as one, fan out, and each goes from before to after by itself. */
export function Fan({ pairs }: { pairs: CompareBlock[] }) {
  const reduced = useReducedMotion();
  const isWide = useWide();
  const box = useRef<HTMLDivElement>(null);
  const onScreen = useInView(box);
  const time = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (!reduced && onScreen) time.set(time.get() + Math.min(delta, 40) / 1000);
  });
  return (
    <div ref={box} aria-hidden="true" className="relative mt-auto h-[calc(var(--card)*1.32+1.75rem)] select-none [--card:clamp(11.5rem,25svh,14.5rem)] lg:h-[min(23rem,42svh)] lg:[--card:17rem]">
      {pairs.slice(0, 3).map((pair, index) => <FanCard key={pair.after} pair={pair} place={[0, -1, 1][index]} spread={isWide ? 112 : 88} time={time} />)}
    </div>
  );
}

/** For a post with neither: its cover rises from the bottom. */
export function RisingCover({ post }: { post: KolPost }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? false : { y: 320, rotate: 5 }}
      animate={{ y: 0, rotate: -2 }}
      transition={{ duration: 1.3, delay: 0.15, ease: EASE_OUT }}
      className="mx-auto mt-auto h-[15rem] w-[min(88%,46rem)] overflow-hidden rounded-t-[2rem] bg-white p-2 pb-0 shadow-[0_18px_60px_-18px_rgba(6,20,80,0.6)] lg:h-[min(18rem,34svh)]"
    >
      <span className="block size-full overflow-hidden rounded-t-[1.6rem]"><PostCover post={post} eager /></span>
    </motion.div>
  );
}
