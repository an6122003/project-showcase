import React from 'react';
import { ArrowDown } from 'lucide-react';
import { FloatingArt } from '../kol/Art';
import { ArtPanels } from '../kol/ArtPanels';
import { Sheet } from '../kol/Frame';
import { Reveal, StretchHeading } from '../kol/motion';
import { awards, principles, principlesIntro } from './data';

/** `onShowProject` brings a project on screen, also one that the chosen focus hides. */
export function Principles({ onShowProject }: { onShowProject: (slug: string) => void }) {
  return (
    <Sheet id="principles" tone="bg-kol-blue text-white">
      <div className="lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <StretchHeading lines={['Operating', 'principles']} className="lg:!text-[3.75rem]" />
        <Reveal><p className="mt-5 max-w-[36rem] text-pretty text-[1.12rem] leading-relaxed lg:mt-0 lg:text-[1.2rem]">{principlesIntro}</p></Reveal>
      </div>
      <ArtPanels items={principles}>
        {({ view, text }) => (
          <>
            <p className="text-[1.08rem] font-extrabold tracking-[-0.02em] text-kol-blue-deep lg:text-[1.2rem]">{view}</p>
            <p className="mt-2 text-pretty text-[1.08rem] leading-relaxed">{text}</p>
          </>
        )}
      </ArtPanels>
      <div id="awards" className="relative mt-16 scroll-mt-28 lg:mt-28 lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-14">
        <div className="mb-5 flex items-end justify-between lg:mb-0 lg:flex-col lg:items-start lg:justify-start lg:gap-5">
          <h3 className="text-[1.9rem] font-extrabold leading-none tracking-[-0.035em] lg:pt-5 lg:text-[2.35rem]">Awards<br className="max-lg:hidden" /> and honors</h3>
          <FloatingArt name="trophy" depth={0.6} turn={4} className="w-28 lg:w-44" />
        </div>
        <ul className="divide-y divide-white/25 border-y border-white/25 lg:self-start">
          {awards.map(({ place, name, project }, index) => (
            <li key={name}>
              <Reveal delay={index * 0.07} className="relative flex items-center gap-4 py-4.5 lg:py-5.5">
                <div className="flex-1 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-baseline lg:gap-8">
                  <p className="text-[1.25rem] font-extrabold leading-tight tracking-[-0.025em] lg:text-[1.45rem]">{place}</p>
                  <p className="mt-1 text-pretty text-[1.05rem] leading-snug lg:mt-0">{name}</p>
                </div>
                {project && (
                  <a href={`#${project}`} onClick={event => { event.preventDefault(); onShowProject(project); }} className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white pl-5 pr-4 text-[1rem] font-extrabold text-kol-ink outline-none transition-colors duration-300 hover:bg-kol-butter focus-visible:ring-4 focus-visible:ring-kol-butter max-sm:size-12 max-sm:justify-center max-sm:p-0">
                    <span className="max-sm:sr-only">View case study</span>
                    <ArrowDown aria-hidden="true" className="size-5 rotate-180" strokeWidth={2.6} />
                  </a>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
