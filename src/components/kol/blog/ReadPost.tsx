import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ACCENT_CLIP, EASE_OUT, WIPE_CLOSED, WIPE_OPEN } from '../motion';
import { PostCover } from '../PostCover';
import type { KolPost } from '../posts';
import { SiteNav } from '../Shell';
import { Blocks, Ending, H2, SPOT, useReading } from './parts';
import { keepNames, type Article, type Section } from './post';

const PAGE = 'mx-auto max-w-[82rem] px-5 lg:px-12';

function Header({ article, post }: { article: Article; post: KolPost }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const zoom = useTransform(() => 1 + (reduced ? 0 : scrollYProgress.get() * 0.14));
  return (
    <header ref={ref} className={`${PAGE} pt-22 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:pt-32`}>
      <div className="[container-type:inline-size]">
        <h1 className="text-balance text-[clamp(2.7rem,13.2cqw,4.5rem)] font-black leading-[1.02] tracking-[-0.045em] [font-stretch:92%] [word-spacing:0.1em]">
          {keepNames(post.title).split(' ').map((word, index) => (
            <React.Fragment key={index}>
              <span className="-mb-[0.2em] -mt-[0.24em] inline-block overflow-hidden pb-[0.2em] pt-[0.24em] align-bottom">
                <motion.span className="inline-block" initial={reduced ? false : { y: '115%' }} animate={{ y: 0 }} transition={{ duration: 0.95, delay: 0.08 + index * 0.05, ease: EASE_OUT }}>{word}</motion.span>
              </span>{' '}
            </React.Fragment>
          ))}
        </h1>
        <p className="mt-5 text-[1.05rem] font-bold text-kol-blue-deep">{article.minutes} phút đọc</p>
      </div>
      <motion.div
        className="mt-7 aspect-[16/11] overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] lg:mt-0"
        initial={reduced ? false : { clipPath: WIPE_CLOSED }}
        animate={{ clipPath: WIPE_OPEN }}
        transition={{ duration: 1.1, delay: 0.3, ease: EASE_OUT }}
      >
        <motion.div className="size-full" style={{ scale: zoom }}><PostCover post={post} eager /></motion.div>
      </motion.div>
    </header>
  );
}

function Contents({ sections, active }: { sections: Section[]; active: number }) {
  return (
    <nav aria-label="Trong bài" className="sticky top-28 max-h-[calc(100svh-9rem)] overflow-y-auto pr-2 [scrollbar-width:none]">
      <ul>
        {sections.map((section, index) => {
          const isActive = index === active;
          return (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={isActive || undefined} className={`relative block rounded-lg py-2 pr-2 text-[1rem] leading-snug outline-none transition-[color,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-4 focus-visible:ring-kol-blue ${isActive ? 'pl-8 font-extrabold text-kol-ink' : 'pl-0 font-medium text-kol-ink/75 hover:text-kol-ink'}`}>
                {isActive && <motion.span layoutId="contents-mark" aria-hidden="true" className="absolute left-0 top-[1em] h-2.5 w-5.5 bg-kol-blue" style={{ clipPath: ACCENT_CLIP }} transition={{ type: 'spring', stiffness: 260, damping: 28 }} />}
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Progress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1.5 origin-left bg-kol-blue" style={{ scaleX }} />;
}

/** A post to read: white and calm, with the contents beside the text on wide screens. */
export function ReadPost({ article, post }: { article: Article; post: KolPost }) {
  const active = useReading(article.sections.map(section => section.id));
  // The cover is already on top of the page.
  const intro = article.intro.filter(block => !(block.kind === 'image' && block.src === post.cover));
  const lead = intro[0]?.kind === 'text' ? intro[0] : undefined;
  return (
    <>
      <SiteNav />
      <Progress />
      <Header article={article} post={post} />
      <main className={PAGE}>
        <div className="pt-10 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14 lg:pt-20 xl:grid-cols-[15rem_minmax(0,43rem)_15rem] xl:justify-between">
          <aside className="hidden lg:block">{article.sections.length > 1 && <Contents sections={article.sections} active={active} />}</aside>
          <article className="min-w-0 max-w-[43rem] [container-type:inline-size]">
            {lead && <p className="text-pretty text-[1.4rem] font-bold leading-[1.36] tracking-[-0.02em] lg:text-[1.6rem]">{lead.text.replace(/\*\*/g, '')}</p>}
            <Blocks blocks={lead ? intro.slice(1) : intro} post={post} />
            {article.sections.map(section => (
              <section key={section.id} id={section.id} className={`pt-12 lg:pt-16 ${SPOT}`}>
                <h2 className={H2}>{section.title}</h2>
                <Blocks blocks={section.blocks} post={post} />
              </section>
            ))}
          </article>
        </div>
        <Ending post={post} />
      </main>
    </>
  );
}
