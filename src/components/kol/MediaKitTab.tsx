import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Contact } from './Contact';
import { channels, collaborationPackages, creatorProof, kolProfile } from './data';
import { CountUp, EASE_OUT, Reveal, StretchHeading } from './motion';

const totalFollowers = channels.reduce((sum, channel) => sum + channel.followers, 0);
const largestChannel = Math.max(...channels.map(channel => channel.followers));
const TONES = ['bg-kol-butter', 'bg-kol-pink', 'bg-kol-mint', 'bg-kol-lilac', 'bg-kol-sky'];
const PAGE = 'mx-auto max-w-[90rem] px-5 [container-type:inline-size] lg:px-12';

/** Wide screens: the channels stand up as columns, as tall as their follower counts. */
function Columns() {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <ul ref={ref} className="hidden grid-cols-5 gap-2.5 lg:grid xl:gap-4">
      {channels.map((channel, index) => {
        const Icon = channel.icon;
        return (
          <li key={channel.platform} className="flex h-[29rem] flex-col justify-end">
            <motion.div className="pb-4 pl-1" initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 0.25 + index * 0.1, ease: EASE_OUT }}>
              <Icon className="size-6" />
              <p className="mt-3 text-[1.85rem] font-extrabold leading-none tracking-[-0.045em] xl:text-[2.2rem]"><CountUp value={channel.followers} duration={1.2 + index * 0.1} /></p>
              <p className="mt-2 text-[1rem] font-bold leading-tight tracking-[-0.02em] xl:text-[1.05rem]">{channel.platform}</p>
              <p className="text-[0.95rem] leading-snug">{channel.highlight}</p>
            </motion.div>
            <motion.div
              className={`shrink-0 origin-bottom rounded-t-[1.6rem] ${TONES[index % TONES.length]}`}
              style={{ height: `${(channel.followers / largestChannel) * 18.5}rem` }}
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : undefined}
              transition={{ duration: 1.2, delay: 0.15 + index * 0.1, ease: EASE_OUT }}
            />
          </li>
        );
      })}
    </ul>
  );
}

function Overview() {
  return (
    <header className="overflow-hidden bg-kol-blue pb-20 pt-6 text-white lg:pb-9 lg:pt-32">
      <div className={`${PAGE} lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16`}>
        <div className="lg:self-center lg:pb-16">
          <h1 className="text-xl font-black tracking-[-0.03em] [font-stretch:118%] lg:text-[1.6rem]">{kolProfile.name}</h1>
          <p className="mt-1 max-w-72 text-[0.98rem] font-medium leading-snug lg:mt-2 lg:max-w-[24rem] lg:text-[1.2rem]">{kolProfile.tagline}</p>
          <p className="mt-16 text-[30cqw] font-black leading-[0.8] tracking-[-0.05em] [font-stretch:84%] lg:mt-14 lg:text-[min(14.6cqw,12.4rem)]">
            <CountUp value={totalFollowers} />
          </p>
          <p className="mt-6 text-balance text-2xl font-bold leading-tight tracking-[-0.02em] lg:text-[1.5rem]">Tổng follower trên {channels.length} kênh duy trì</p>
        </div>
        <Columns />
      </div>
    </header>
  );
}

/** Phones: the channels as a list with bars. */
function Channels() {
  return (
    <section className="relative -mt-9 rounded-t-[2.25rem] bg-white px-5 pb-24 pt-12 [container-type:inline-size] lg:hidden">
      <StretchHeading lines={['Chỉ số', 'từng kênh']} />
      <ul className="mt-10 space-y-9">
        {channels.map((channel, index) => {
          const Icon = channel.icon;
          return (
            <li key={channel.platform}>
              <div className="flex items-end justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Icon className="size-6 shrink-0 text-kol-blue" />
                  <div className="min-w-0">
                    <p className="text-lg font-bold leading-tight">{channel.platform}</p>
                    <p className="truncate text-sm text-kol-ink/75">{channel.account}</p>
                  </div>
                </div>
                <p className="text-[2.6rem] font-extrabold leading-[0.85] tracking-[-0.045em]">
                  <CountUp value={channel.followers} duration={1.2 + index * 0.1} />
                </p>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-kol-sky">
                <motion.div
                  className="h-full origin-left rounded-full bg-kol-blue"
                  style={{ width: `${(channel.followers / largestChannel) * 100}%` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 1.3, delay: 0.1, ease: EASE_OUT }}
                />
              </div>
              <p className="mt-2.5 text-sm text-kol-ink/75">{channel.highlight}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

function Statement({ item }: { item: (typeof creatorProof)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.95', 'start 0.6'] });
  const words = item.value.split(' ');
  return (
    <div ref={ref} className="lg:grid lg:grid-cols-[13rem_minmax(0,6fr)_minmax(0,5fr)] lg:items-baseline lg:gap-12 lg:border-t-2 lg:border-kol-ink/10 lg:py-10">
      <h3 className="text-base font-bold text-kol-blue-deep lg:text-[1.05rem]">{item.label}</h3>
      <p className="mt-2 text-balance text-[clamp(2.2rem,10.2cqw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] lg:mt-0 lg:text-[2.6rem]">
        {reduced
          ? item.value
          : words.map((word, index) => (
              <Word key={`${word}-${index}`} word={word} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]} />
            ))}
      </p>
      <p className="mt-4 max-w-[32rem] text-pretty text-[1.05rem] leading-relaxed text-kol-ink/80 lg:mt-0">{item.detail}</p>
    </div>
  );
}

function Positioning() {
  return (
    <section className="relative -mt-9 rounded-t-[2.25rem] bg-kol-pink pb-28 pt-14 lg:-mt-12 lg:rounded-t-[3rem] lg:bg-white lg:pb-20 lg:pt-20">
      <div className={PAGE}>
        <h2 className="sr-only">Định vị creator</h2>
        <p className="mb-14 max-w-[52rem] text-pretty text-[1.2rem] font-bold leading-snug tracking-[-0.01em] lg:mb-16 lg:text-[1.75rem] lg:font-extrabold lg:leading-[1.3] lg:tracking-[-0.025em]">{kolProfile.bio}</p>
        <div className="space-y-20 lg:space-y-0">
          {creatorProof.map(item => <Statement key={item.label} item={item} />)}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section className="relative -mt-9 rounded-t-[2.25rem] bg-white pb-28 pt-12 lg:mt-0 lg:rounded-none lg:pb-36 lg:pt-10">
      <div className={PAGE}>
        <StretchHeading lines={['Gói hợp tác']} className="lg:!text-[3.25rem]" />
        <div className="mt-8 space-y-3 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-5 lg:space-y-0">
          {collaborationPackages.map((service, index) => (
            <Reveal key={service.name} delay={index * 0.08}>
              <article className={`flex h-full flex-col rounded-[1.75rem] p-6 lg:min-h-[21rem] lg:rounded-[2.1rem] lg:p-8 ${['bg-kol-sky', 'bg-kol-butter', 'bg-kol-mint'][index % 3]}`}>
                <h3 className="text-balance text-2xl font-extrabold leading-[1.08] tracking-[-0.025em] lg:text-[1.9rem]">{service.name}</h3>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-kol-ink/85 lg:mt-4">{service.description}</p>
                <p className="mt-auto pt-5 text-[1.05rem] font-bold text-kol-blue-deep">{service.price}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MediaKitTab() {
  return (
    <main className="relative">
      <Overview />
      <Channels />
      <Positioning />
      <Packages />
      <Contact id="lien-he" title="Liên hệ hợp tác" text="Gửi mình brief hoặc chỉ một ý tưởng cũng được. Mình trả lời qua email." art="tripod" />
    </main>
  );
}
