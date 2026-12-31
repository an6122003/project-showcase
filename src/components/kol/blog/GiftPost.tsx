import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, FolderGit2, TableProperties, X } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Art } from '../Art';
import { ACCENT_CLIP, EASE_OUT, Reveal, useHasScrolled } from '../motion';
import { openPanel } from '../openPanel';
import { Portrait } from '../Portrait';
import { PostCover } from '../PostCover';
import type { KolPost } from '../posts';
import { SiteNav } from '../Shell';
import { useWide } from '../useWide';
import { EmailForm, OpenedNote, useGift } from './gift';
import { Blocks, Cropped, Ending, FileIcon, goTo, H2, PairCompare, PlayButton, PromptCard, SPOT, StackedCompare, TONES } from './parts';
import { giftParts, keepNames, parseArticle, type Article, type Block, type CompareBlock, type GateBlock, type Section } from './post';
import { Fan, RisingCover, Wheel } from './stage';

const PAGE = 'mx-auto max-w-[82rem] px-5 lg:px-12';
const BUTTER = 'bg-kol-butter text-kol-ink hover:bg-[#FFE27A]';
const BESIDE = 'mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0';
const isPicture = (block: Block) => block.kind === 'image';
const isStep = (block: Block) => block.kind === 'heading' && Boolean(block.number);
function Hero({ title, post, gate, pairs, giftId, formRef }: { title: string; post: KolPost; gate: GateBlock; pairs: CompareBlock[]; giftId: string; formRef: React.RefObject<HTMLDivElement | null> }) {
  const gift = useGift();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(() => (reduced ? 0 : scrollYProgress.get() * 130));
  return (
    <header ref={ref} className="relative isolate flex min-h-svh flex-col overflow-hidden bg-kol-blue pb-7 pt-18 text-white [container-type:inline-size] lg:min-h-[min(100svh,58rem)] lg:pt-32">
      <motion.div aria-hidden="true" className="absolute left-[-30%] top-[-12%] -z-10 h-[125%] w-[160%] bg-[#4B7BFF]" style={{ clipPath: ACCENT_CLIP }} initial={reduced ? false : { y: '-100%' }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: EASE_OUT }} />
      <motion.div className="px-5 pb-6 pt-5 text-center lg:pb-2 lg:pt-0" style={{ y }}>
        <h1 className="mx-auto max-w-[54rem] text-balance text-[clamp(2.6rem,12.4cqw,4.75rem)] font-black leading-[1.01] tracking-[-0.05em] [font-stretch:104%] [word-spacing:0.08em]">
          {title.split(' ').map((word, index) => (
            <React.Fragment key={index}>
              <motion.span className="inline-block" initial={reduced ? false : { opacity: 0, y: '0.7em', rotate: 5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 190, damping: 19, delay: 0.1 + index * 0.05 }}>{word}</motion.span>{' '}
            </React.Fragment>
          ))}
        </h1>
        <div ref={formRef} className="mx-auto mt-5 max-w-[33rem] lg:mt-6">
          <AnimatePresence mode="wait" initial={false}>
            {gift.isOpen ? (
              <motion.div key="open" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} className="space-y-3">
                <OpenedNote className="rounded-[1.75rem] bg-white p-3 pr-5 text-left text-kol-ink" />
                <button type="button" onClick={() => goTo(giftId)} className={`group inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-8 text-[1.1rem] font-extrabold outline-none transition-colors focus-visible:ring-4 focus-visible:ring-kol-ink max-lg:w-full ${BUTTER}`}>
                  Xem {gate.what} <ArrowDown className="size-5 transition-transform duration-500 group-hover:translate-y-1" strokeWidth={2.6} />
                </button>
              </motion.div>
            ) : (
              <motion.div key="form" exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}>
                <EmailForm id="email-dau-trang" look="pill" label={`Điền email để mở ${gate.what}`} button="Mở quà" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      {post.cards?.length ? <Wheel cards={post.cards} /> : pairs.length ? <Fan pairs={pairs} /> : <RisingCover post={post} />}
    </header>
  );
}

/** A guide in numbered steps. On wide screens the words of a step stay beside its pictures. */
function Steps({ section, post, className }: { section: Section; post: KolPost; className: string }) {
  const isWide = useWide();
  const { blocks } = section;
  const starts = blocks.flatMap((block, index) => (isStep(block) ? [index] : []));
  return (
    <section id={section.id} className={`${SPOT} ${className} [container-type:inline-size]`}>
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end lg:gap-16">
        <h2 className={H2}>{section.title}</h2>
        <div className="lg:-mb-5"><Blocks blocks={blocks.slice(0, starts[0])} post={post} /></div>
      </div>
      <ol className="mt-12 space-y-16 lg:mt-20 lg:space-y-24">
        {starts.map((start, index) => {
          const heading = blocks[start];
          const step = blocks.slice(start + 1, starts[index + 1]);
          if (heading.kind !== 'heading') return null;
          return (
            <li key={heading.id} id={heading.id} className={`${SPOT} lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16`}>
              <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                <h3 className="flex items-center gap-4 text-[1.55rem] font-extrabold leading-[1.1] tracking-[-0.03em] lg:gap-5 lg:text-[1.9rem]">
                  <span className="shrink-0 text-[4.75rem] font-black leading-[0.8] tracking-[-0.05em] text-kol-blue [font-stretch:70%] lg:text-[6rem]"><span className="sr-only">Bước </span>{heading.number}</span>
                  <span className="min-w-0 text-balance">{heading.title}</span>
                </h3>
                <Blocks blocks={isWide ? step.filter(block => !isPicture(block)) : step} post={post} firstTone={index} />
              </div>
              {isWide && <div className="[&>:first-child]:mt-0 [&>:last-child]:mb-0"><Blocks blocks={step.filter(isPicture)} post={post} /></div>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** One section. Its heading stays beside the text on wide screens; a set of prompts gets the whole width in two columns. */
function Part({ section, post, children, className = 'pt-18 lg:pt-28' }: { section: Section; post: KolPost; children?: React.ReactNode; className?: string }) {
  if (!children && section.blocks.filter(isStep).length > 2) return <Steps section={section} post={post} className={className} />;
  const heading = <h2 className={H2}>{section.title}</h2>;
  const prompts = section.blocks.filter(block => block.kind === 'prompt');
  if (!children && prompts.length > 3) {
    const at = section.blocks.indexOf(prompts[0]);
    return (
      <section id={section.id} className={`${SPOT} ${className} [container-type:inline-size]`}>
        {heading}
        <div className="max-w-[43rem]"><Blocks blocks={section.blocks.slice(0, at)} post={post} /></div>
        <div className="mt-7 grid gap-4 lg:mt-10 lg:grid-cols-2 lg:gap-5">
          {prompts.map((prompt, index) => <PromptCard key={index} prompt={prompt} tone={TONES[index % TONES.length]} crop={post.cards?.find(card => card.name === prompt.title)?.crop} className="" />)}
        </div>
        <div className="max-w-[43rem]"><Blocks blocks={section.blocks.slice(at).filter(block => block.kind !== 'prompt')} post={post} /></div>
      </section>
    );
  }
  return (
    <section id={section.id} className={`${SPOT} ${className} [container-type:inline-size] lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16`}>
      <div className="self-start lg:sticky lg:top-28">{heading}</div>
      <div className="min-w-0 [container-type:inline-size] lg:-mt-4">{children ?? <Blocks blocks={section.blocks} post={post} />}</div>
    </section>
  );
}

/**
 * What the email opens, laid out as tiles. The contents come from the list above the email box in the post.
 * `sampleId` adds a taste of the file below the tiles. Without `onAsk` there is nothing left to open.
 */
function Inside({ section, gate, post, sampleId, onAsk }: { section: Section; gate: GateBlock; post: KolPost; sampleId?: string; onAsk?: () => void }) {
  const parts = giftParts(section.blocks);
  const teaser = <p className="max-h-52 select-none overflow-hidden whitespace-pre-wrap text-[1.05rem] font-medium leading-relaxed [mask-image:linear-gradient(to_bottom,black_30%,transparent)]">{gate.preview}</p>;
  const openButton = onAsk && (
    <button type="button" onClick={onAsk} className="inline-flex min-h-14 items-center justify-center rounded-full bg-kol-blue px-8 text-[1.1rem] font-extrabold text-white outline-none transition-colors hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink max-sm:w-full">Mở {gate.what}</button>
  );

  if (!parts.length) {
    const at = section.blocks.indexOf(gate);
    return (
      <Part section={section} post={post}>
        <Blocks blocks={section.blocks.slice(0, at)} post={post} />
        <div className="rounded-[2rem] bg-kol-lilac p-6 sm:p-8">
          <div aria-hidden="true">{teaser}</div>
          <div className="mt-4">{openButton}</div>
        </div>
        <Blocks blocks={section.blocks.slice(at + 1)} post={post} />
      </Part>
    );
  }

  const intro = section.blocks.find(block => block.kind === 'text');
  const cards = post.cards ?? [];
  const names = cards.map(card => card.name.toLowerCase());
  const isSet = (text: string) => text.toLowerCase().replace(/\.$/, '').split(', ').filter(name => names.includes(name)).length > 4;
  const capital = (text: string) => text.replace(/^./, first => first.toUpperCase());
  /** "10 prompt từng bước" is a big 10 and "Prompt từng bước". A number further on stays in the title too. */
  const split = (name: string) => {
    const count = name.match(/^(\d+)\s+(.+)$/);
    return { number: count?.[1] ?? name.match(/\d+/)?.[0], title: count ? capital(count[2]) : name };
  };
  const set = parts.find(part => isSet(part.text));
  const tiles = parts.filter(part => part !== set);
  // Three tiles in a row, and wider ones at the end when they don't divide by three.
  const wideTiles = [0, Math.min(tiles.length, 4), 2][tiles.length % 3];
  const TITLE = 'text-[1.6rem] font-extrabold leading-[1.08] tracking-[-0.03em]';
  const NUMBER = 'block text-[6.5rem] font-black leading-[0.78] tracking-[-0.06em] text-kol-blue [font-stretch:70%]';
  return (
    <section id={section.id} className={`pt-18 [container-type:inline-size] lg:pt-28 ${SPOT}`}>
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div>
          <h2 className={H2}>{section.title}</h2>
          {intro?.kind === 'text' && <p className="mt-3.5 max-w-[34rem] text-pretty text-[1.12rem] leading-relaxed text-kol-ink/85">{intro.text}</p>}
        </div>
        {openButton && <div className="hidden shrink-0 lg:block">{openButton}</div>}
      </div>
      {set && (
        <Reveal className="mt-7 rounded-[2.1rem] bg-kol-sky p-5 sm:p-6 lg:mt-10 lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:items-center lg:gap-9 lg:p-8">
          <div className="flex items-end gap-4 lg:flex-col lg:items-start lg:gap-5">
            <span className={NUMBER}>{split(set.name).number}</span>
            <h3 className={`max-w-[9rem] pb-0.5 ${TITLE}`}>{split(set.name).title}</h3>
          </div>
          <ul className="mt-6 grid auto-rows-fr grid-cols-2 gap-x-3 sm:gap-x-8 lg:mt-0 lg:auto-rows-auto lg:grid-cols-5 lg:gap-x-4 lg:gap-y-5">
            {cards.map(card => (
              <li key={card.name} className="flex items-center gap-2.5 border-t-2 border-kol-ink/10 py-2 text-[1.02rem] font-bold leading-tight tracking-[-0.02em] sm:gap-4 sm:text-[1.2rem] lg:flex-col lg:items-stretch lg:gap-2.5 lg:border-0 lg:py-0 lg:text-[1.05rem]">
                <Cropped crop={card.crop} className="w-11 shrink-0 rounded-[0.8rem] sm:w-14 lg:w-full lg:rounded-[1.3rem]" />
                <span className="min-w-0 lg:px-1">{card.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
      <div className={`grid gap-3.5 lg:grid-cols-6 lg:gap-5 ${set ? 'mt-3.5 lg:mt-5' : 'mt-7 lg:mt-10'}`}>
        {tiles.map((part, index) => {
          const { number, title } = split(part.name);
          const isFullPrompt = part.name === 'Prompt đầy đủ';
          const Icon = /repo/i.test(part.name) ? FolderGit2 : TableProperties;
          return (
            <Reveal key={part.name} delay={0.07 * index} className={`flex flex-col justify-between gap-5 rounded-[2.1rem] p-6 lg:p-7 ${tiles.length === 1 ? 'lg:col-span-6' : index < tiles.length - wideTiles ? 'lg:col-span-2' : 'lg:col-span-3'} ${['bg-kol-butter', 'bg-kol-mint', 'bg-kol-pink'][index] ?? 'bg-kol-lilac'}`}>
              {number ? <span className={NUMBER}>{number}</span> : isFullPrompt ? <div aria-hidden="true" className="rounded-[1.4rem] bg-white px-4 pt-4 max-lg:order-2 [&_p]:max-h-36 [&_p]:text-[0.98rem] lg:[&_p]:max-h-28">{teaser}</div> : <Icon aria-hidden="true" className="size-16 text-kol-blue" strokeWidth={1.8} />}
              <div>
                <h3 className={TITLE}>{title}</h3>
                <p className="mt-2 text-pretty text-[1.05rem] leading-relaxed text-kol-ink/85">{capital(part.text)}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      {sampleId && onAsk && (
        <Reveal className="mt-3.5 lg:mt-5">
          <div id={sampleId} className={`rounded-[2.1rem] bg-kol-sky p-2 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,4fr)] lg:gap-2 ${SPOT}`}>
            <div className="flex items-center gap-4 p-4 lg:flex-col lg:items-start lg:justify-between lg:p-5">
              <FileIcon kind="MD" className="w-15 text-[1.05rem] lg:w-22 lg:text-[1.6rem]" />
              <h3 className={TITLE}>{capital(gate.what)}</h3>
            </div>
            <div className="rounded-[1.6rem] bg-white px-5 pt-5 lg:px-7 lg:pt-7">{teaser}</div>
          </div>
        </Reveal>
      )}
      {openButton && <div className="mt-6 lg:hidden">{openButton}</div>}
    </section>
  );
}

function OpenedGift({ section, gate, post }: { section: Section; gate: GateBlock; post: KolPost }) {
  const gift = useGift();
  const parts = useMemo((): Section[] => {
    if (!gate.isPage) return [{ id: 'qua-cua-ban', title: 'Prompt đầy đủ', blocks: [{ kind: 'prompt', long: true, texts: [{ text: gift.text }] }] }];
    const { intro, sections } = parseArticle(gift.text);
    return intro.length ? [{ id: 'qua-cua-ban', title: section.title, blocks: intro }, ...sections] : sections;
  }, [gate.isPage, gift.text, section.title]);
  return (
    <motion.div id={section.id} className={SPOT} initial={gift.openings ? { opacity: 0, y: 90 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}>
      {parts.map((part, index) => <Part key={part.id} section={part} post={post} className={index ? undefined : 'pt-14 lg:pt-24'} />)}
    </motion.div>
  );
}

/** Phones and tablets: floats along once the first form has scrolled away, and opens the form without losing your place. */
function AskBar({ title, post, isShown, onAsk }: { title: string; post: KolPost; isShown: boolean; onAsk: () => void }) {
  return (
    <motion.div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-[27rem] lg:hidden" initial={{ y: 160 }} animate={{ y: isShown ? 0 : 160 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }} inert={!isShown}>
      <button type="button" onClick={onAsk} className="flex w-full items-center gap-3 rounded-full bg-kol-ink p-2 pl-3 text-left text-white shadow-[0_18px_44px_-12px_rgba(14,27,77,0.7)] outline-none focus-visible:ring-4 focus-visible:ring-kol-blue max-[359px]:pl-6">
        <span className="flex shrink-0 -space-x-4 max-[359px]:hidden">
          {post.cards?.length ? (
            post.cards.slice(0, 3).map(card => <Cropped key={card.name} crop={card.crop} className="w-11 rounded-full ring-2 ring-kol-ink" />)
          ) : (
            <span className="block size-11 overflow-hidden rounded-full"><PostCover post={post} /></span>
          )}
        </span>
        <span className="line-clamp-2 min-w-0 flex-1 text-[1.02rem] font-bold leading-[1.15]">{title}</span>
        <span className="flex min-h-12 items-center rounded-full bg-kol-butter px-5 text-[1.05rem] font-extrabold text-kol-ink">Mở quà</span>
      </button>
    </motion.div>
  );
}

function AskSheet({ gate, isShown, onClose }: { gate: GateBlock; isShown: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isShown) {
      ref.current?.close();
      return;
    }
    openPanel(ref.current);
    // Straight into the field on computers. On phones that would throw the keyboard over the sheet.
    const field = window.matchMedia('(min-width: 1024px)').matches ? panel.current?.querySelector('input') : null;
    (field ?? panel.current)?.focus();
  }, [isShown]);
  return (
    <dialog
      ref={ref}
      aria-label={`Điền email để mở ${gate.what}`}
      onClose={onClose}
      onClick={event => event.target === ref.current && onClose()}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-kol-ink backdrop:bg-kol-ink/55 backdrop:backdrop-blur-sm open:flex open:items-end open:justify-center open:sm:items-center"
    >
      {isShown && (
        <motion.div ref={panel} tabIndex={-1} initial={{ y: 420 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 280, damping: 30 }} className="relative w-full max-w-[34rem] rounded-t-[2.25rem] bg-kol-blue px-5 pb-8 pt-7 outline-none sm:rounded-[2.25rem] sm:p-10">
          <Art name="gift" className="absolute -top-28 left-4 w-32 sm:-top-31 sm:left-8 sm:w-36" />
          <button type="button" onClick={onClose} aria-label="Đóng" className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white/15 text-white outline-none hover:bg-white/25 focus-visible:ring-4 focus-visible:ring-kol-butter"><X className="size-5" strokeWidth={2.8} /></button>
          <EmailForm id="email-bang" look="large" label={`Điền email để mở ${gate.what}`} button={`Mở ${gate.what}`} className="[&_label]:pr-12" />
        </motion.div>
      )}
    </dialog>
  );
}

function LastCall({ gate, formRef }: { gate: GateBlock; formRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={formRef} className="relative isolate mt-20 overflow-hidden rounded-[2.25rem] bg-kol-blue [container-type:inline-size] lg:mt-28 lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:rounded-[2.75rem]">
      <div aria-hidden="true" className="absolute right-[-10%] top-[-20%] -z-10 h-[150%] w-[85%] bg-[#4B7BFF]" style={{ clipPath: ACCENT_CLIP }} />
      <div className="p-5 pt-8 sm:p-10 lg:self-center lg:p-14 lg:pr-4">
        <EmailForm id="email-cuoi-trang" look="large" label={`Điền email để mở ${gate.what}`} button={`Mở ${gate.what}`} className="max-w-[38rem]" />
      </div>
      <Portrait loading="lazy" className="mx-auto h-auto w-[min(74cqw,20rem)] lg:mr-8 lg:mt-8 lg:w-[22rem]" />
    </div>
  );
}

/** A post whose gift opens with an email: the email comes first, on blue. */
export function GiftPost({ article, post, section, gate }: { article: Article; post: KolPost; section: Section; gate: GateBlock }) {
  const gift = useGift();
  const { isOpen, openings } = gift;
  const heroForm = useRef<HTMLDivElement>(null);
  const lastForm = useRef<HTMLDivElement>(null);
  const hasScrolled = useHasScrolled();
  const isHeroForm = useInView(heroForm);
  const isPastLastForm = useInView(lastForm, { margin: '99999px 0px 0px 0px' });
  const [isAsking, setIsAsking] = useState(false);

  // From the sheet or the last form, opening the gift takes you up to it.
  useEffect(() => {
    if (!openings) return;
    setIsAsking(false);
    const isAtTop = heroForm.current && heroForm.current.getBoundingClientRect().bottom > 0;
    const timer = window.setTimeout(() => goTo(section.id), isAtTop ? 1500 : 150);
    return () => window.clearTimeout(timer);
  }, [openings, section.id]);

  const ask = () => {
    if (isHeroForm) heroForm.current?.querySelector('input')?.focus();
    else setIsAsking(true);
  };

  const texts = article.intro.filter(block => block.kind === 'text');
  const play = article.intro.find(block => block.kind === 'button');
  const pairs = article.intro.filter((block): block is CompareBlock => block.kind === 'compare');
  // Beside the opening words: the before and after, or else the first picture. Several before and afters get a row of their own.
  const picture = post.compare || pairs.length ? undefined : article.intro.find(isPicture);
  const isRow = pairs.length > 1;
  const extra = article.intro.filter(block => !['text', 'compare'].includes(block.kind) && block !== play && block !== picture && !(block.kind === 'image' && block.src === post.compare?.src));
  const isCredits = (part: Section) => part.title === 'Nguồn';
  // An email box alone in its section: the section before it says what is inside, and the gift opens right below that.
  const before = article.sections[article.sections.indexOf(section) - 1];
  const about = section.blocks.length === 1 && before && giftParts([...before.blocks, gate]).length ? before : undefined;
  const [first, ...others] = article.sections.filter(part => part !== section && part !== about && !isCredits(part));
  const credits = article.sections.find(isCredits);
  const afterGate = gate.isPage ? section.blocks.slice(section.blocks.indexOf(gate) + 1) : [];
  const opened = isOpen && <OpenedGift section={section} gate={gate} post={post} />;
  const inside = about ? (
    <>
      <Inside section={{ ...about, blocks: [...about.blocks, gate] }} gate={gate} post={post} sampleId={section.id} onAsk={isOpen ? undefined : ask} />
      {opened}
    </>
  ) : (
    !isOpen && <Inside section={section} gate={gate} post={post} onAsk={ask} />
  );

  return (
    <>
      <SiteNav
        action={
          <button type="button" onClick={() => (isOpen ? goTo(section.id) : ask())} className={`ml-1 flex h-12 items-center rounded-full px-6 text-[1rem] font-extrabold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink ${BUTTER}`}>
            {isOpen ? 'Quà của bạn' : 'Mở quà'}
          </button>
        }
      />
      <Hero title={keepNames(post.title)} post={post} gate={gate} pairs={pairs} giftId={section.id} formRef={heroForm} />
      <main className="relative -mt-9 rounded-t-[2.25rem] bg-white lg:-mt-12 lg:rounded-t-[3rem]">
        <div className={PAGE}>
          {!about && opened}
          <section className={`pt-14 [container-type:inline-size] lg:pt-24 ${post.compare || picture || pairs.length ? 'lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16' : ''}`}>
            {texts[0] && (
              <p className="max-w-[44rem] text-pretty text-[clamp(1.6rem,6.8cqw,2.1rem)] font-extrabold leading-[1.16] tracking-[-0.03em] lg:self-end">
                {/* Bold here is what the reader types, so it looks like a field with words in it. */}
                {texts[0].text.split('**').map((part, index) => (index % 2 ? <mark key={index} className="whitespace-nowrap rounded-[0.35em] bg-kol-butter px-[0.2em] text-inherit">{part}</mark> : part))}
              </p>
            )}
            {post.compare && <StackedCompare compare={post.compare} className={BESIDE} />}
            {pairs.length === 1 && <PairCompare pair={pairs[0]} className={BESIDE} />}
            {picture && <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-9"><Blocks blocks={[picture]} post={post} /></div>}
            <div className={`mt-6 max-w-[43rem] ${isRow ? 'lg:-mb-5 lg:mt-0 lg:self-end' : 'lg:mt-2'}`}>
              <Blocks blocks={[...texts.slice(1), ...extra]} post={post} />
              {play && <PlayButton label={play.label} href={play.href} className="lg:mt-3" />}
            </div>
            {isRow && (
              <div className={`mt-8 grid gap-9 sm:gap-3.5 lg:col-span-2 lg:mt-12 lg:gap-5 ${pairs.length % 3 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
                {pairs.map((pair, index) => <PairCompare key={pair.after} pair={pair} delay={(index % 3) * 0.16} />)}
              </div>
            )}
          </section>
          {gate.isPage && inside}
          {first && <Part section={first} post={post} />}
          {!gate.isPage && inside}
          {others.map(part => <Part key={part.id} section={part} post={post} />)}
          {afterGate.length > 0 && (
            <div className="pt-16 [container-type:inline-size] lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:pt-24">
              <div><Blocks blocks={afterGate.filter(isPicture)} post={post} /></div>
              <div><Blocks blocks={afterGate.filter(block => !isPicture(block))} post={post} /></div>
            </div>
          )}
          {!isOpen && <LastCall gate={gate} formRef={lastForm} />}
          <Ending post={post} />
          {credits && <div id={credits.id} className={`border-t-2 border-kol-ink/10 pb-28 pt-6 lg:pb-14 [&_p]:my-2 [&_p]:max-w-[46rem] [&_p]:text-[0.98rem] ${SPOT}`}><Blocks blocks={credits.blocks} post={post} /></div>}
        </div>
      </main>
      {!isOpen && (
        <>
          <AskBar title={about ? `Lấy ${gate.what}` : section.title} post={post} isShown={hasScrolled && !isHeroForm && !isPastLastForm && !isAsking} onAsk={() => setIsAsking(true)} />
          <AskSheet gate={gate} isShown={isAsking} onClose={() => setIsAsking(false)} />
        </>
      )}
    </>
  );
}
