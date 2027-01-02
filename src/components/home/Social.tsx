import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { channels, channelsReadOn, totalFollowers } from '../channels';
import { Art } from '../kol/Art';
import { ChannelBars, ChannelColumns } from '../kol/Channels';
import { PAGE } from '../kol/Frame';
import { CountUp, Reveal } from '../kol/motion';
import { social } from './data';

const DAY = 'Building by day.';
const NIGHT = 'Breaking it down by night.';

/** One sky with the two lines on it. The day and the night draw the same one, so the edge between them runs through the letters. */
function Sky({ art, isNight = false }: { art: 'sun' | 'moon'; isNight?: boolean }) {
  return (
    <div className={`${PAGE} relative flex h-full flex-col justify-end pb-14 lg:pb-20`}>
      <Art name={art} className="absolute right-[4%] top-[9%] !w-[34%] max-w-64 lg:right-[7%] lg:top-[14%] lg:!w-[21%] lg:max-w-none" />
      <p className="text-balance text-[clamp(2.9rem,14.6cqw,5rem)] font-black leading-[0.92] tracking-[-0.05em] lg:text-[min(9.4cqw,8.4rem)] lg:leading-[0.9]">
        <span className={`block transition-none ${isNight ? 'text-white/45' : ''}`}>{DAY}</span>
        <span className={`block ${isNight ? 'text-kol-butter' : 'text-kol-ink/30'}`}>{NIGHT}</span>
      </p>
    </div>
  );
}

/** Night falls across the page with the slant of the accent mark, and turns the sun into the moon. */
function Nightfall() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'start 0.08'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const edge = useTransform(smooth, [0, 1], reduced ? [52, 52] : [112, -34]);
  const night = useMotionTemplate`polygon(${edge}% 0, 100% 0, 100% 100%, calc(${edge}% + 22%) 100%)`;
  return (
    <div ref={ref} className="relative h-[34rem] overflow-hidden rounded-t-[2.25rem] bg-[#9CC7FF] text-kol-ink lg:h-[44rem] lg:rounded-t-[3rem]">
      <h2 className="sr-only">{DAY} {NIGHT}</h2>
      <div aria-hidden="true" className="absolute inset-0"><Sky art="sun" /></div>
      <motion.div aria-hidden="true" className="absolute inset-0 bg-kol-ink text-white" style={{ clipPath: night }}><Sky art="moon" isNight /></motion.div>
    </div>
  );
}

function Posts() {
  return (
    <ul className="-mx-5 mt-16 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:mt-24 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
      {social.posts.map(({ platform, title, src, icon: Icon }, index) => (
        <li key={platform} className={`w-[19rem] shrink-0 snap-start lg:w-auto ${index % 2 ? 'lg:translate-y-10' : ''}`}>
          <Reveal delay={index * 0.08} className="overflow-hidden rounded-[1.75rem] bg-white p-2 text-kol-ink">
            <p className="flex items-center gap-2.5 px-3 pb-3 pt-2 text-[1.05rem] font-extrabold tracking-[-0.02em]"><Icon className="size-5" />{platform}</p>
            <iframe src={src} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="h-[27rem] w-full rounded-[1.35rem] border-0 bg-kol-mist" />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Social() {
  return (
    <section id="social" className="relative -mt-9 scroll-mt-0 lg:-mt-12">
      <Nightfall />
      <div className="bg-kol-ink pb-28 text-white lg:pb-44">
        <div className={PAGE}>
          <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <div className="lg:self-end lg:pb-3">
              <p className="max-w-[34rem] text-pretty text-[1.12rem] leading-relaxed lg:text-[1.2rem]">{social.text}</p>
              <p className="mt-12 text-[28cqw] font-black leading-[0.8] tracking-[-0.05em] [font-stretch:84%] lg:mt-16 lg:text-[min(13cqw,11.2rem)]"><CountUp value={totalFollowers} locale="en-US" /></p>
              <p className="mt-6 text-balance text-[1.4rem] font-extrabold leading-tight tracking-[-0.025em] lg:text-[1.6rem]">followers across {channels.length} channels</p>
              <p className="mt-1.5 text-[1rem] text-white/75">As of <time dateTime={channelsReadOn}>{new Date(channelsReadOn).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' })}</time></p>
            </div>
            <ChannelColumns locale="en-US" line="account" />
            <ChannelBars locale="en-US" line="account" isOnDark className="mt-14 lg:hidden" />
          </div>
          <Posts />
          <div className="mt-10 flex justify-center lg:mt-24">
            <a href="/kol/" className="group inline-flex min-h-15 items-center justify-center gap-2.5 rounded-full bg-kol-butter px-8 text-[1.08rem] font-extrabold text-kol-ink outline-none transition-colors duration-300 hover:bg-white focus-visible:ring-4 focus-visible:ring-white max-sm:w-full">
              Visit my creator page
              <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
