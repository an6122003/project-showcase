import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { channels } from '../channels';
import { CountUp, EASE_OUT } from './motion';

const largest = Math.max(...channels.map(channel => channel.followers));
const TONES = ['bg-kol-butter', 'bg-kol-pink', 'bg-kol-mint', 'bg-kol-lilac', 'bg-kol-sky'];
const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;
type Props = { locale?: string; /** The small line of a channel. */ line?: 'highlight' | 'account'; className?: string };

/** Wide screens: the channels stand up as columns, as tall as their follower counts. They take the text color around them. */
export function ChannelColumns({ locale, line = 'highlight', className = '' }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <ul ref={ref} className={`hidden grid-cols-5 gap-2.5 lg:grid xl:gap-4 ${className}`}>
      {channels.map((channel, index) => {
        const Icon = channel.icon;
        return (
          <li key={channel.platform}>
            <a href={channel.href} {...newTab} className="group flex h-[29rem] flex-col justify-end rounded-t-[1.6rem] outline-none focus-visible:ring-4 focus-visible:ring-kol-butter">
              <motion.div className="pb-4 pl-1" initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, delay: 0.25 + index * 0.1, ease: EASE_OUT }}>
                <Icon className="size-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1" />
                <p className="mt-3 text-[1.85rem] font-extrabold leading-none tracking-[-0.045em] xl:text-[2.2rem]"><CountUp value={channel.followers} duration={1.2 + index * 0.1} locale={locale} /></p>
                <p className="mt-2 text-[1rem] font-bold leading-tight tracking-[-0.02em] underline-offset-4 group-hover:underline xl:text-[1.05rem]">{channel.platform}</p>
                {/* Account names don't fit in the narrowest columns. */}
                <p className={`text-[0.95rem] leading-snug ${line === 'account' ? 'truncate max-xl:hidden' : 'text-balance'}`}>{channel[line]}</p>
              </motion.div>
              <motion.div
                className={`shrink-0 origin-bottom rounded-t-[1.6rem] ${TONES[index % TONES.length]}`}
                style={{ height: `${(channel.followers / largest) * 18.5}rem` }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : undefined}
                transition={{ duration: 1.2, delay: 0.15 + index * 0.1, ease: EASE_OUT }}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Phones: the same as a list with bars. */
export function ChannelBars({ locale, line = 'highlight', isOnDark = false, className = '' }: Props & { isOnDark?: boolean }) {
  return (
    <ul className={`space-y-9 ${className}`}>
      {channels.map((channel, index) => {
        const Icon = channel.icon;
        return (
          <li key={channel.platform}>
            <a href={channel.href} {...newTab} className="block rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-kol-blue">
              <div className="flex items-end justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Icon className={`size-6 shrink-0 ${isOnDark ? '' : 'text-kol-blue'}`} />
                  <div className="min-w-0">
                    <p className="text-lg font-bold leading-tight">{channel.platform}</p>
                    <p className="truncate text-sm opacity-75">{channel.account}</p>
                  </div>
                </div>
                <p className="text-[2.6rem] font-extrabold leading-[0.85] tracking-[-0.045em]">
                  <CountUp value={channel.followers} duration={1.2 + index * 0.1} locale={locale} />
                </p>
              </div>
              <div className={`mt-4 h-3 overflow-hidden rounded-full ${isOnDark ? 'bg-white/15' : 'bg-kol-sky'}`}>
                <motion.div
                  className={`h-full origin-left rounded-full ${isOnDark ? TONES[index % TONES.length] : 'bg-kol-blue'}`}
                  style={{ width: `${(channel.followers / largest) * 100}%` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  transition={{ duration: 1.3, delay: 0.1, ease: EASE_OUT }}
                />
              </div>
              {line === 'highlight' && <p className="mt-2.5 text-sm opacity-75">{channel.highlight}</p>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
