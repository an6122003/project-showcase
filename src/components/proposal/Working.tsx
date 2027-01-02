import React, { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { FloatingArt } from '../kol/Art';
import { ArtPanels } from '../kol/ArtPanels';
import { Sheet } from '../kol/Frame';
import { ACCENT_CLIP, Reveal, StretchHeading } from '../kol/motion';
import { forms, mail, steps } from './data';

/** The ways to work together. */
export function Forms() {
  return (
    <Sheet id="packages">
      <div className="lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <StretchHeading lines={['Các hình thức', 'hợp tác cùng An']} className="!text-[clamp(1.9rem,10.2cqw,4rem)] lg:!text-[3.75rem]" />
        <Reveal><p className="mt-5 max-w-[36rem] text-pretty text-[1.12rem] leading-relaxed text-kol-ink/85 lg:mt-0 lg:text-[1.2rem]">{forms.text}</p></Reveal>
      </div>
      <ArtPanels items={forms.items} className="lg:!h-[31rem]">
        {({ name, where, text, includes }) => (
          <>
            <p className="text-[1.08rem] font-extrabold tracking-[-0.02em] text-kol-blue-deep lg:text-[1.15rem]">{where}</p>
            <p className="mt-2 text-pretty text-[1.08rem] leading-relaxed">{text}</p>
            <ul className="mt-3 space-y-1.5">
              {includes.map(include => <li key={include} className="flex gap-2.5 text-[1.05rem] font-bold leading-snug"><Check aria-hidden="true" className="mt-[0.1em] size-5 shrink-0 text-kol-blue" strokeWidth={3.2} />{include}</li>)}
            </ul>
            <a href={mail(`Hợp tác với An À Ha: ${name}`)} className="group mt-5 inline-flex min-h-13 items-center gap-2 rounded-full bg-kol-blue px-6 text-[1.02rem] font-extrabold text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink">
              Trao đổi hình thức này
              <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" strokeWidth={2.6} />
            </a>
          </>
        )}
      </ArtPanels>
    </Sheet>
  );
}

/** From the brief to the report. The line between the steps fills as the page scrolls. */
export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });
  const fill = reduced ? 1 : progress;
  return (
    <Sheet tone="bg-kol-ink text-white" label="Quy trình hợp tác">
      <div className="flex items-end justify-between gap-6">
        <div>
          <StretchHeading lines={['Quy trình rõ ràng', 'ở từng bước']} className="!text-[clamp(1.8rem,9cqw,4rem)] lg:!text-[3.75rem]" />
          <p className="mt-5 max-w-[40rem] text-pretty text-[1.12rem] leading-relaxed text-white/85 lg:text-[1.2rem]">Từ tiếp nhận brief, thống nhất ý tưởng, sản xuất, duyệt nội dung đến báo cáo, mỗi giai đoạn đều có đầu việc và mốc thời gian cụ thể.</p>
        </div>
        <FloatingArt name="clipboard" depth={0.7} turn={4} className="hidden w-[13rem] shrink-0 lg:block" />
      </div>
      <ol ref={ref} className="relative mt-12 space-y-9 lg:mt-20 lg:grid lg:grid-cols-5 lg:gap-6 lg:space-y-0">
        <li aria-hidden="true" className="absolute bottom-2 left-[0.9rem] top-2 w-1 rounded-full bg-white/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.15rem] lg:h-1 lg:w-auto">
          <motion.span className="absolute inset-0 origin-top rounded-full bg-kol-butter lg:hidden" style={{ scaleY: fill }} />
          <motion.span className="absolute inset-0 hidden origin-left rounded-full bg-kol-butter lg:block" style={{ scaleX: fill }} />
        </li>
        {steps.map(({ name, text }, index) => (
          <li key={name} className="relative pl-12 lg:pl-0">
            <span aria-hidden="true" className="absolute left-0 top-0 size-8 bg-kol-butter lg:static lg:block lg:size-10" style={{ clipPath: ACCENT_CLIP }} />
            <Reveal delay={index * 0.08} className="lg:mt-6">
              <h3 className="text-[1.55rem] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[1.8rem]">{name}</h3>
              <p className="mt-2 max-w-[22rem] text-pretty text-[1.08rem] leading-relaxed text-white/85">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Sheet>
  );
}
