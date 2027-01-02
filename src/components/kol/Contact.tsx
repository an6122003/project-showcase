import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FloatingArt, hasArt, type ArtName } from './Art';
import { kolProfile } from './data';
import { SocialLinks, type Social } from './Frame';
import { Reveal } from './motion';
import { CopyButton } from './tools';

type ContactProps = {
  id: string;
  title: string;
  text: string;
  /** What stands beside the words: a drawn object, or `picture`. Without either, the title and the buttons share the width. */
  art?: ArtName;
  picture?: React.ReactNode;
  /** The subject of the email. */
  subject?: string;
  /** The button that copies the address: its label, and what it says afterwards. */
  copy?: [string, string];
  /** Other ways to write. */
  more?: Array<{ label: string; href: string }>;
  name?: string;
  line?: React.ReactNode;
  links?: Social[];
  /** Phones: the page has a bar at the bottom, so the footer leaves room for it. */
  hasBar?: boolean;
  children?: React.ReactNode;
};

/** The way to reach An, and the end of every page. */
export function Contact({
  id, title, text, art = '', picture, subject, children,
  copy = ['Chép email', 'Đã chép'],
  more = [{ label: 'Nhắn @anndaynee', href: 'https://www.instagram.com/anndaynee/' }],
  name = kolProfile.name, line = kolProfile.slogan, links, hasBar = true,
}: ContactProps) {
  const hasPicture = Boolean(picture) || hasArt(art);
  return (
    <section id={id} className={`relative -mt-9 rounded-t-[2.25rem] bg-kol-sky pt-14 lg:-mt-12 lg:rounded-t-[3rem] lg:pb-10 lg:pt-24 ${hasBar ? 'pb-36' : 'pb-12'}`}>
      <div className="mx-auto max-w-[90rem] px-5 [container-type:inline-size] lg:px-12">
        <div className={`${picture ? 'max-lg:flex max-lg:flex-col' : ''} lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16 ${hasPicture ? 'lg:grid-rows-[1fr_auto_auto_1fr]' : 'lg:items-end'}`}>
          {picture ?? <FloatingArt name={art} depth={0.8} turn={3} className="mx-auto mb-4 w-[62%] max-w-72 lg:col-start-2 lg:row-span-4 lg:mb-0 lg:w-full lg:max-w-[27rem] lg:self-center" />}
          <Reveal className="lg:col-start-1 lg:row-start-2">
            <h2 className="max-w-[42rem] text-balance text-[clamp(2.4rem,11.4cqw,4rem)] font-black leading-[1] tracking-[-0.045em] [font-stretch:104%]">{title}</h2>
          </Reveal>
          <Reveal delay={0.06} className={hasPicture ? 'lg:col-start-1 lg:row-start-3' : 'lg:col-start-2 lg:row-start-2'}>
            <p className="mt-4 max-w-[30rem] text-pretty text-[1.15rem] leading-relaxed text-kol-ink/85 lg:text-[1.2rem]">{text}</p>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a href={`mailto:${kolProfile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`} className="group inline-flex min-h-15 items-center justify-center gap-2.5 rounded-full bg-kol-blue px-7 text-[1.08rem] font-extrabold tracking-[-0.01em] text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink max-sm:w-full max-sm:px-4">
                {kolProfile.email}
                <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </a>
              <CopyButton text={kolProfile.email} label={copy[0]} done={copy[1]} className="min-h-15 whitespace-nowrap bg-white text-kol-ink hover:text-kol-blue-deep max-sm:flex-1 max-sm:justify-center max-sm:px-3" />
              {more.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-15 items-center justify-center whitespace-nowrap rounded-full bg-white px-6 text-[0.95rem] font-bold outline-none transition-colors duration-300 hover:text-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-blue max-sm:flex-1 max-sm:px-3">{label}</a>
              ))}
            </div>
            {children}
          </Reveal>
        </div>
        <footer className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t-2 border-kol-ink/10 pt-6 lg:mt-24">
          <p className="text-balance text-[1.05rem] font-bold leading-snug"><span className="block text-[1.5rem] font-black tracking-[-0.045em] [font-stretch:112%]">{name}</span>{line}</p>
          <SocialLinks links={links} />
        </footer>
      </div>
    </section>
  );
}
