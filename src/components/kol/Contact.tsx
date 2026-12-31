import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FloatingArt, hasArt, type ArtName } from './Art';
import { CopyButton } from './blog/parts';
import { kolProfile } from './data';
import { Reveal } from './motion';
import { SocialLinks } from './Shell';

/** The way to reach An. It closes both sides of /kol. Without a picture, the title and the buttons share the width. */
export function Contact({ id, title, text, art }: { id: string; title: string; text: string; art: ArtName }) {
  return (
    <section id={id} className="relative -mt-9 rounded-t-[2.25rem] bg-kol-sky pb-36 pt-14 lg:-mt-12 lg:rounded-t-[3rem] lg:pb-10 lg:pt-24">
      <div className="mx-auto max-w-[90rem] px-5 [container-type:inline-size] lg:px-12">
        <div className={`lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16 ${hasArt(art) ? 'lg:grid-rows-[1fr_auto_auto_1fr]' : 'lg:items-end'}`}>
          <FloatingArt name={art} depth={0.8} turn={3} className="mx-auto mb-4 w-[62%] max-w-72 lg:col-start-2 lg:row-span-4 lg:mb-0 lg:w-full lg:max-w-[27rem] lg:self-center" />
          <Reveal className="lg:col-start-1 lg:row-start-2">
            <h2 className="max-w-[42rem] text-balance text-[clamp(2.4rem,11.4cqw,4rem)] font-black leading-[1] tracking-[-0.045em] [font-stretch:104%]">{title}</h2>
          </Reveal>
          <Reveal delay={0.06} className={hasArt(art) ? 'lg:col-start-1 lg:row-start-3' : 'lg:col-start-2 lg:row-start-2'}>
            <p className="mt-4 max-w-[30rem] text-pretty text-[1.15rem] leading-relaxed text-kol-ink/85 lg:text-[1.2rem]">{text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a href={`mailto:${kolProfile.email}`} className="group inline-flex min-h-15 items-center justify-center gap-2.5 rounded-full bg-kol-blue px-7 text-[1.08rem] font-extrabold tracking-[-0.01em] text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink max-sm:w-full max-sm:px-4">
                {kolProfile.email}
                <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </a>
              <CopyButton text={kolProfile.email} label="Chép email" className="min-h-15 bg-white text-kol-ink hover:text-kol-blue-deep max-sm:flex-1 max-sm:justify-center" />
              <a href="https://www.instagram.com/anndaynee/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-15 items-center justify-center whitespace-nowrap rounded-full bg-white px-6 text-[0.95rem] font-bold outline-none transition-colors duration-300 hover:text-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-blue max-sm:flex-1 max-sm:px-3">Nhắn @anndaynee</a>
            </div>
          </Reveal>
        </div>
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t-2 border-kol-ink/10 pt-6 lg:mt-24">
          <p className="text-[1.05rem] font-bold leading-snug"><span className="block text-[1.5rem] font-black tracking-[-0.045em] [font-stretch:112%]">{kolProfile.name}</span>{kolProfile.slogan}</p>
          <SocialLinks />
        </footer>
      </div>
    </section>
  );
}
