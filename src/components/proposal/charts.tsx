import React, { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { EASE_OUT, formatNumber } from '../kol/motion';
import type { Part } from './data';

/** Tell apart by color-blind readers too. Every part also has its name and number in text. */
const FILLS = ['bg-kol-blue', 'bg-[#F0A000]', 'bg-[#D94F8A]'];

const textOf = ({ value, text }: Part, unit = '%') => text ?? `${formatNumber(value)}${unit}`;

/** Starts a chart when it comes into view, or shows it finished to people who ask for less motion. */
function useDraw<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  return { ref, isDrawn: inView || Boolean(reduced), reduced };
}

function Key({ parts, active, onActive, unit }: { parts: Part[]; active: number | null; onActive: (index: number | null) => void; unit?: string }) {
  return (
    <ul className="mt-5">
      {parts.map((part, index) => (
        <li key={part.label} onPointerEnter={() => onActive(index)} onPointerLeave={() => onActive(null)} className={`flex items-center gap-3 py-1.5 text-[1.05rem] leading-tight transition-opacity duration-300 ${active === null || active === index ? '' : 'opacity-45'}`}>
          <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-[0.3rem] ${FILLS[index]}`} />
          <span className="min-w-0 flex-1">{part.label}</span>
          <span className="font-extrabold tabular-nums">{textOf(part, unit)}</span>
        </li>
      ))}
    </ul>
  );
}

/** Two or three parts of one whole, as one long bar. It grows taller where its card has room. */
export function Split({ parts, unit }: { parts: Part[]; unit?: string }) {
  const { ref, isDrawn } = useDraw<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  return (
    <div ref={ref} className="flex flex-1 flex-col justify-end">
      <motion.div aria-hidden="true" className="flex max-h-60 min-h-14 flex-1 gap-0.5 overflow-hidden rounded-[1.1rem]" initial={false} animate={{ clipPath: isDrawn ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)' }} transition={{ duration: 1.1, ease: EASE_OUT }}>
        {parts.map((part, index) => (
          <span
            key={part.label}
            onPointerEnter={() => setActive(index)}
            onPointerLeave={() => setActive(null)}
            style={{ flexGrow: part.value }}
            className={`min-w-[3px] basis-0 transition-opacity duration-300 ${FILLS[index]} ${active === null || active === index ? '' : 'opacity-35'}`}
          />
        ))}
      </motion.div>
      <Key parts={parts} active={active} onActive={setActive} unit={unit} />
    </div>
  );
}

/** A whole that can be counted: one square for each. */
export function Squares({ parts }: { parts: Part[] }) {
  const { ref, isDrawn, reduced } = useDraw<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const squares = parts.flatMap((part, index) => Array.from({ length: part.value }, () => index));
  return (
    <div ref={ref}>
      <div aria-hidden="true" className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[3px] lg:grid-cols-[repeat(23,minmax(0,1fr))] lg:gap-1">
        {squares.map((part, index) => (
          <motion.span
            key={index}
            initial={false}
            animate={{ scale: isDrawn ? 1 : 0 }}
            transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.009, ease: EASE_OUT }}
            onPointerEnter={() => setActive(part)}
            onPointerLeave={() => setActive(null)}
            className={`aspect-square rounded-[22%] transition-opacity duration-300 ${FILLS[part]} ${active === null || active === part ? '' : 'opacity-35'}`}
          />
        ))}
      </div>
      <Key parts={parts} active={active} onActive={setActive} unit="" />
    </div>
  );
}

/** Shares of one whole, the track being all of it. With `of`, the longest bar fills its track. The rows spread over the height of the card. */
export function Bars({ parts, of = 100, isCompact = false }: { parts: Part[]; of?: number; isCompact?: boolean }) {
  const { ref, isDrawn } = useDraw<HTMLUListElement>();
  return (
    <ul ref={ref} className={isCompact ? 'space-y-2.5' : 'flex flex-1 flex-col justify-between gap-4'}>
      {parts.map((part, index) => {
        const bar = (
          <span aria-hidden="true" className={`block overflow-hidden rounded-full bg-kol-sky/70 ${isCompact ? 'h-2.5' : 'h-3.5'}`}>
            <motion.span className="block h-full origin-left rounded-full bg-kol-blue" style={{ width: `${(part.value / of) * 100}%` }} initial={false} animate={{ scaleX: isDrawn ? 1 : 0 }} transition={{ duration: 1.1, delay: index * 0.05, ease: EASE_OUT }} />
          </span>
        );
        return isCompact ? (
          <li key={part.label} className="grid grid-cols-[4.4rem_minmax(0,1fr)_3.9rem] items-center gap-3 text-[1rem] leading-tight">
            <span>{part.label}</span>{bar}<span className="text-right font-extrabold tabular-nums">{textOf(part)}</span>
          </li>
        ) : (
          <li key={part.label}>
            <span className="flex justify-between gap-4 pb-2 text-[1.05rem] leading-tight"><span>{part.label}</span><span className="font-extrabold tabular-nums">{textOf(part)}</span></span>
            {bar}
          </li>
        );
      })}
    </ul>
  );
}

/** Steps in time, or bands of age, as columns. `strong` are the ones the title speaks about. */
export function Columns({ parts, strong, unit = '%', className = 'min-h-56' }: { parts: Part[]; strong?: string[]; unit?: string; className?: string }) {
  const { ref, isDrawn } = useDraw<HTMLUListElement>();
  const most = Math.max(...parts.map(part => part.value));
  return (
    <ul ref={ref} className={`flex flex-1 gap-1.5 lg:gap-2.5 ${className}`}>
      {parts.map((part, index) => {
        const isStrong = !strong || strong.includes(part.label);
        return (
          <li key={part.label} className="group flex min-w-0 flex-1 flex-col justify-end text-center">
            <span className="order-last whitespace-nowrap border-t-2 border-kol-ink/15 pt-2 text-[0.88rem] leading-tight tracking-[-0.02em] text-kol-ink/80 lg:text-[0.98rem]">{part.label}</span>
            <span className={`whitespace-nowrap pb-1.5 text-[0.85rem] leading-none tracking-[-0.03em] tabular-nums lg:text-[1rem] ${isStrong ? 'font-extrabold' : 'font-semibold text-kol-ink/80'}`}>
              {/* The exact number, where there is one behind the short one. */}
              <span className={part.text ? 'lg:group-hover:hidden' : ''}>{textOf(part, unit)}</span>
              {part.text && <span aria-hidden="true" className="hidden lg:group-hover:inline">{formatNumber(part.value)}</span>}
            </span>
            <motion.span
              aria-hidden="true"
              className={`block w-full shrink-0 origin-bottom rounded-t-[0.5rem] transition-colors duration-300 ${isStrong ? 'bg-kol-blue' : 'bg-[#A9C6F7] group-hover:bg-[#8FB4F5]'}`}
              style={{ height: `${(part.value / most) * 78}%` }}
              initial={false}
              animate={{ scaleY: isDrawn ? 1 : 0 }}
              transition={{ duration: 1, delay: index * 0.05, ease: EASE_OUT }}
            />
          </li>
        );
      })}
    </ul>
  );
}

/** From where to where a number usually falls. */
export function Ranges({ rows, ticks, top }: { rows: Array<{ label: string; from: number; to: number; text: string }>; ticks: Array<{ at: number; label: string }>; top: number }) {
  const { ref, isDrawn } = useDraw<HTMLDivElement>();
  const at = (value: number) => `${(value / top) * 100}%`;
  return (
    <div ref={ref} className="relative pb-8">
      <div aria-hidden="true" className="absolute inset-0">
        {ticks.map(({ at: value, label }, index) => (
          <span key={label} className="absolute inset-y-0 flex flex-col justify-end border-l-2 border-kol-ink/10" style={{ left: `calc(${at(value)} - ${index === ticks.length - 1 ? 2 : 0}px)` }}>
            <span className={`absolute bottom-0 whitespace-nowrap text-[0.95rem] leading-none text-kol-ink/75 ${index === 0 ? 'left-1.5' : index === ticks.length - 1 ? 'right-1.5' : 'left-1.5'}`}>{label}</span>
          </span>
        ))}
      </div>
      <ul className="relative space-y-6 py-2">
        {rows.map(({ label, from, to, text }, index) => (
          <li key={label}>
            <p className="flex gap-3 text-[1.05rem] leading-tight" style={{ paddingLeft: at(from) }}><span className="whitespace-nowrap bg-white">{label} <b className="font-extrabold">{text}</b></span></p>
            <motion.span aria-hidden="true" className={`mt-2 block h-6 origin-left rounded-[0.5rem] ${FILLS[index]}`} style={{ marginLeft: at(from), width: at(to - from) }} initial={false} animate={{ scaleX: isDrawn ? 1 : 0 }} transition={{ duration: 1, delay: index * 0.12, ease: EASE_OUT }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
