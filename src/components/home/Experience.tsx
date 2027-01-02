import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { FloatingArt } from '../kol/Art';
import { resolveAsset } from '../kol/data';
import { Sheet } from '../kol/Frame';
import { ACCENT_CLIP, EASE_OUT, Reveal, StretchHeading } from '../kol/motion';
import { education, experience, extracurricular, focuses, person, type Chapter, type Focus } from './data';
import { FocusSwitch } from './FocusSwitch';

/** One role. Outside the chosen focus it folds down to its title, so the whole path stays in view. */
function Role({ chapter, focus }: { chapter: Chapter; focus: Focus }) {
  const isOn = chapter.focuses.includes(focus);
  return (
    <li className="relative pl-11 lg:grid lg:grid-cols-[10.5rem_minmax(0,1fr)] lg:gap-x-[4.5rem] lg:pl-0">
      <span aria-hidden="true" className={`absolute -left-1 top-0 size-8 transition-colors duration-500 lg:left-[11.6rem] lg:size-9 ${isOn ? 'bg-kol-blue' : 'bg-[#A9C6F7]'}`} style={{ clipPath: ACCENT_CLIP }} />
      <p className="text-[1rem] whitespace-nowrap font-bold text-kol-blue-deep lg:pt-1.5 lg:text-right">{chapter.when}</p>
      <div className={`transition-opacity duration-500 ${isOn ? '' : 'opacity-65'}`}>
        <h4 className="mt-1 text-balance text-[1.55rem] font-extrabold leading-[1.08] tracking-[-0.03em] lg:mt-0 lg:text-[2rem]">{chapter.role}</h4>
        <p className="mt-1 text-[1.08rem] font-bold leading-snug">{chapter.place}</p>
        <motion.div className="overflow-hidden" initial={false} animate={{ height: isOn ? 'auto' : 0, opacity: isOn ? 1 : 0 }} transition={{ duration: 0.55, ease: EASE_OUT }}>
          <p className="max-w-[42rem] text-pretty pt-3 text-[1.08rem] leading-relaxed text-kol-ink/85">{chapter.text}</p>
        </motion.div>
      </div>
    </li>
  );
}

function Path({ title, chapters, focus, progress }: { title: string; chapters: Chapter[]; focus: Focus; progress?: MotionValue<number> }) {
  return (
    <div>
      <h3 className="mb-7 text-[1.15rem] font-extrabold tracking-[-0.02em] lg:mb-9 lg:pl-[15rem] lg:text-[1.3rem]">{title}</h3>
      <div className="relative">
        {/* The line between the roles fills as the page scrolls. */}
        <span aria-hidden="true" className="absolute bottom-2 left-[0.65rem] top-2 w-1 rounded-full bg-kol-sky lg:left-[12.6rem]">
          <motion.span className="absolute inset-0 origin-top rounded-full bg-kol-blue" style={{ scaleY: progress ?? 1 }} />
        </span>
        <ul className="space-y-11 lg:space-y-14">{chapters.map(chapter => <Role key={chapter.role} chapter={chapter} focus={focus} />)}</ul>
      </div>
    </div>
  );
}

function Education() {
  return (
    <Reveal className="relative overflow-hidden rounded-[2rem] bg-kol-butter p-2.5 sm:flex lg:rounded-[2.25rem]">
      <img src={resolveAsset(education.photo)} alt="An in a graduation gown" width={900} height={899} loading="lazy" className="aspect-[5/4] w-full rounded-[1.5rem] object-cover object-[50%_30%] sm:aspect-square sm:w-[44%] lg:aspect-[6/5] lg:rounded-[1.75rem]" />
      <div className="flex flex-1 flex-col p-5 pb-6 sm:p-7 lg:p-9">
        <h3 className="text-[1.15rem] font-extrabold tracking-[-0.02em] lg:text-[1.3rem]">Education</h3>
        <FloatingArt name="gradcap" depth={0.4} turn={4} className="my-auto w-32 max-sm:absolute max-sm:right-5 max-sm:-mt-20 lg:w-44" />
        <p className="mt-2 text-balance text-[1.7rem] font-extrabold leading-[1.05] tracking-[-0.035em] lg:text-[2.2rem]">{education.role}</p>
        <p className="mt-2 text-[1.08rem] font-bold leading-snug">{education.place}</p>
        <p className="text-[1.08rem] leading-relaxed">{education.text}</p>
      </div>
    </Reveal>
  );
}

const out = 'group inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-[1.05rem] font-extrabold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink max-sm:w-full';

export function Experience({ focus, onFocus }: { focus: Focus; onFocus: (focus: Focus) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const work = useTransform(smooth, [0, 0.58], [reduced ? 1 : 0, 1]);
  const beside = useTransform(smooth, [0.62, 1], [reduced ? 1 : 0, 1]);
  const arrow = <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.6} />;
  return (
    <Sheet id="experience" tone="bg-kol-mist">
      <div className="lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[23rem_minmax(0,1fr)] xl:gap-20">
        <div className="relative lg:sticky lg:top-28 lg:self-start">
          <StretchHeading lines={['Experience']} className="lg:!text-[3.1rem]" />
          <p aria-live="polite" className="mt-3 max-w-[21rem] text-pretty text-[1.08rem] leading-relaxed text-kol-ink/85 lg:min-h-[5.6rem]">{focuses.find(({ id }) => id === focus)?.text}</p>
          <FocusSwitch focus={focus} onChange={onFocus} className="mt-5 bg-white" />
          <FloatingArt name="briefcase" depth={0.6} turn={4} className="mt-9 w-[13.5rem] max-lg:hidden" />
        </div>
        <div className="mt-12 lg:mt-3">
          <div ref={ref} className="space-y-16 lg:space-y-20">
            <Path title="Work" chapters={experience} focus={focus} progress={work} />
            <Path title="Extracurricular" chapters={extracurricular} focus={focus} progress={beside} />
          </div>
          <div className="mt-16 lg:mt-20"><Education /></div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a href={person.experience} target="_blank" rel="noopener noreferrer" className={`${out} bg-kol-blue text-white hover:bg-kol-blue-deep`}>View full experience {arrow}</a>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className={`${out} bg-white hover:text-kol-blue-deep`}>Connect on LinkedIn {arrow}</a>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
