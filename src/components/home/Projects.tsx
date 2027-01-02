import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { resolveAsset } from '../kol/data';
import { Sheet } from '../kol/Frame';
import { EASE_OUT, StretchHeading } from '../kol/motion';
import { focuses, projects, type Focus, type Project } from './data';
import { FocusSwitch } from './FocusSwitch';

/** `lying` puts the picture beside the words on wide screens. */
function Card({ project, lying, onOpen }: { project: Project; lying?: 'left' | 'right'; onOpen: (project: Project) => void }) {
  const { slug, name, title, role, text, tags, badge, note, tone, action } = project;
  const press = 'mt-6 inline-flex items-center gap-2 self-start rounded-full bg-kol-blue py-3.5 pl-6 pr-5 text-[1.05rem] font-extrabold text-white outline-none transition-colors duration-300 group-hover:bg-kol-blue-deep after:absolute after:inset-0 after:rounded-[2rem] focus-visible:after:ring-4 focus-visible:after:ring-kol-ink lg:after:rounded-[2.25rem]';
  const arrow = 'size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]';
  return (
    <motion.article
      id={slug}
      layout="position"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.75, ease: EASE_OUT }}
      className={`group relative flex scroll-mt-5 flex-col rounded-[2rem] p-2.5 lg:rounded-[2.25rem] ${tone} ${lying ? `lg:col-span-2 lg:items-stretch ${lying === 'left' ? 'lg:flex-row' : 'lg:flex-row-reverse'}` : ''}`}
    >
      <span className={`block shrink-0 overflow-hidden rounded-[1.5rem] lg:rounded-[1.75rem] ${lying ? 'max-lg:aspect-video lg:w-[57%]' : 'aspect-video'}`}>
        <img src={resolveAsset(`/projects/${slug}/cover.webp`)} alt="" loading="lazy" className="size-full object-cover object-left-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]" />
      </span>
      <div className={`flex flex-1 flex-col px-3 pb-4 pt-6 lg:px-5 lg:pb-5 ${lying ? 'lg:px-8 lg:pb-7 lg:pt-7' : ''}`}>
        {badge && <p className="mb-4 self-start rounded-full bg-white/75 px-4 py-1.5 text-[0.95rem] font-bold leading-snug tracking-[-0.01em]">{badge}</p>}
        <h3 className="text-balance">
          <span className={`block text-[clamp(2.9rem,14cqw,4.2rem)] font-black leading-[0.9] tracking-[-0.04em] [font-stretch:78%] ${lying ? 'lg:text-[min(5.6cqw,4.9rem)]' : 'lg:text-[min(4.7cqw,3.9rem)]'}`}>{name} </span>
          <span className={`mt-2.5 block text-[1.3rem] font-extrabold leading-[1.12] tracking-[-0.025em] ${lying ? 'lg:text-[1.65rem]' : 'lg:text-[1.45rem]'}`}>{title}</span>
        </h3>
        <p className="mt-2 text-[1rem] font-semibold leading-snug text-kol-ink/75">{role}</p>
        <p className="mt-4 max-w-[36rem] text-pretty text-[1.05rem] leading-relaxed">{text}</p>
        <p className="mb-auto mt-4 text-pretty text-[0.98rem] font-bold leading-snug text-kol-blue-deep">{tags.join(', ')}{note && <span className="mt-1 block font-semibold text-kol-ink/75">{note}</span>}</p>
        {action.href
          ? <a href={action.href} target="_blank" rel="noopener noreferrer" className={press}>{action.label}<ArrowUpRight aria-hidden="true" className={`${arrow} group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} strokeWidth={2.6} /></a>
          : <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project)} className={press}>{action.label}<ArrowRight aria-hidden="true" className={`${arrow} group-hover:translate-x-1`} strokeWidth={2.6} /></button>}
      </div>
    </motion.article>
  );
}

export function Projects({ focus, onFocus, onOpen }: { focus: Focus; onFocus: (focus: Focus) => void; onOpen: (project: Project) => void }) {
  const shown = projects.filter(project => project.focuses.includes(focus));
  return (
    <Sheet id="projects">
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
        <div>
          <StretchHeading lines={['Selected work', 'and case studies']} className="!text-[clamp(1.9rem,9.6cqw,4rem)] lg:!text-[3.75rem]" />
          <p aria-live="polite" className="mt-4 max-w-[38rem] text-pretty text-[1.1rem] leading-relaxed text-kol-ink/85 lg:text-[1.2rem]">{focuses.find(({ id }) => id === focus)?.text} <b className="whitespace-nowrap font-extrabold text-kol-ink">{shown.length} case studies.</b></p>
        </div>
        <FocusSwitch focus={focus} onChange={onFocus} className="mt-6 bg-kol-mist lg:mt-0" />
      </div>
      {/* The first one lies across the page, the others stand in pairs, and one left over at the end lies too. */}
      <div className="mt-9 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, index) => (
            <Card key={project.slug} project={project} onOpen={onOpen} lying={index === 0 ? 'left' : index === shown.length - 1 && index % 2 ? 'right' : undefined} />
          ))}
        </AnimatePresence>
      </div>
    </Sheet>
  );
}
