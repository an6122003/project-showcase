import React from 'react';
import { FloatingArt } from '../kol/Art';
import { Sheet } from '../kol/Frame';
import { LitWords, Reveal } from '../kol/motion';
import { about, competencies } from './data';

export function About() {
  return (
    <Sheet id="about">
      <h2 className="text-[1.15rem] font-extrabold tracking-[-0.02em] text-kol-blue-deep lg:text-[1.3rem]">About me</h2>
      <div className="mt-4 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 xl:gap-24">
        <LitWords text={about.statement} className="text-pretty text-[clamp(2.15rem,10.2cqw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] lg:text-[min(5cqw,4.1rem)]" />
        <div className="mt-8 space-y-5 text-pretty text-[1.1rem] leading-relaxed text-kol-ink/85 lg:mt-2">
          {about.story.map(text => <Reveal key={text}><p>{text}</p></Reveal>)}
          <Reveal><p className="text-[1.2rem] font-extrabold leading-snug tracking-[-0.02em] text-kol-ink">{about.range}</p></Reveal>
        </div>
      </div>
      <h3 className="sr-only">Core competencies</h3>
      {/* Each object stands on its title and looks out over the edge of the card. */}
      <ul className="mt-36 grid gap-x-5 gap-y-28 sm:max-lg:grid-cols-2 lg:mt-48 lg:grid-cols-3">
        {competencies.map(({ name, text, skills, art, tone }, index) => (
          <li key={name} className={index === 2 ? 'sm:max-lg:col-span-2' : ''}>
            <Reveal delay={index * 0.1} className={`relative flex h-full flex-col rounded-[2rem] p-6 lg:rounded-[2.25rem] lg:p-8 ${tone}`}>
              <span className="-mt-28 mb-5 flex h-44 items-end lg:-mt-40 lg:mb-7 lg:h-64"><FloatingArt name={art} depth={0.5} turn={3} delay={0.15 + index * 0.1} className="w-32 lg:w-[11.5rem]" /></span>
              <h4 className="text-[1.85rem] font-extrabold leading-[1.02] tracking-[-0.035em] lg:text-[2.1rem]">{name}</h4>
              <p className="mt-3 max-w-[24rem] text-pretty text-[1.08rem] leading-relaxed">{text}</p>
              <ul aria-label="Skills" className="mt-auto flex flex-wrap gap-1.5 pt-7">
                {skills.map(skill => <li key={skill} className="rounded-full bg-white/75 px-3.5 py-1.5 text-[0.95rem] font-bold tracking-[-0.01em]">{skill}</li>)}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
