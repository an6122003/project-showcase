import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, FolderGit2, X } from 'lucide-react';
import { AnimatePresence, animate, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, wrap, type MotionValue } from 'motion/react';
import { Art } from '../Art';
import { ACCENT_CLIP, EASE_OUT, Reveal, useHasScrolled } from '../motion';
import { openPanel } from '../openPanel';
import { Portrait } from '../Portrait';
import { PostCover } from '../PostCover';
import type { KolPost } from '../posts';
import { SiteNav } from '../Shell';
import { EmailForm, OpenedNote, useGift } from './gift';
import { Blocks, Compare, Cropped, DeckCard, Ending, goTo, H2, PlayButton, PromptCard, SPOT, TONES } from './parts';
import { giftParts, keepNames, parseArticle, type Article, type Block, type GateBlock, type Section } from './post';

const PAGE = 'mx-auto max-w-[82rem] px-5 lg:px-12';
const BUTTER = 'bg-kol-butter text-kol-ink hover:bg-[#FFE27A]';
const STEP = 13;

function WheelCard({ index, count, turn, children }: { index: number; count: number; turn: MotionValue<number>; children: React.ReactNode }) {
  const half = (count * STEP) / 2;
  const rotate = useTransform(turn, at => wrap(-half, half, index * STEP + at));
  return (
    <motion.div className="absolute left-1/2 top-9 -ml-[calc(var(--card)/2)] w-[var(--card)]" style={{ rotate, transformOrigin: '50% var(--radius-wheel)' }}>
      <motion.div whileHover={{ y: -24 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>{children}</motion.div>
    </motion.div>
  );
}

/** The prompts as a wheel of cards. It turns by itself, follows a drag, and spins when the gift opens. */
function Wheel({ cards }: { cards: NonNullable<KolPost['cards']> }) {
  const gift = useGift();
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const onScreen = useInView(box);
  const turn = useMotionValue(0);
  const push = useRef(0);
  const isHeld = useRef(false);
  const around = Array.from({ length: Math.ceil(12 / cards.length) * cards.length }, (_, index) => ({ ...cards[index % cards.length], number: (index % cards.length) + 1 }));

  useAnimationFrame((_, delta) => {
    if (reduced || !onScreen || isHeld.current) return;
    const step = Math.min(delta, 40);
    push.current *= 0.9965 ** step;
    turn.set(turn.get() + (push.current - 0.0024) * step);
  });

  useEffect(() => {
    if (reduced || !gift.openings) return;
    const controls = animate(turn, turn.get() - 150, { duration: 1.7, ease: EASE_OUT });
    return () => controls.stop();
  }, [gift.openings, reduced, turn]);

  const degreesPerPixel = () => STEP / ((box.current?.querySelector<HTMLElement>('[data-card]')?.offsetWidth ?? 200) * 0.92);

  return (
    <motion.div
      ref={box}
      aria-hidden="true"
      onPanStart={() => {
        isHeld.current = true;
        push.current = 0;
      }}
      onPan={(_, info) => turn.set(turn.get() + info.delta.x * degreesPerPixel())}
      onPanEnd={(_, info) => {
        isHeld.current = false;
        push.current = (info.velocity.x / 1000) * degreesPerPixel();
      }}
      initial={reduced ? false : { y: 420, rotate: 24 }}
      animate={{ y: 0, rotate: 0 }}
      transition={{ duration: 1.5, delay: 0.15, ease: EASE_OUT }}
      style={{ transformOrigin: '50% var(--radius-wheel)' }}
      className="relative mt-auto h-[17.5rem] cursor-grab touch-pan-y select-none [--card:9.8rem] [--radius-wheel:37rem] active:cursor-grabbing sm:h-[21rem] sm:[--card:12rem] sm:[--radius-wheel:48rem] lg:h-[min(23rem,42svh)] lg:[--card:11.5rem] lg:[--radius-wheel:max(52rem,60vw)]"
    >
      {around.map((card, index) => (
        <WheelCard key={index} index={index} count={around.length} turn={turn}>
          <div data-card><DeckCard number={card.number} name={card.name} crop={card.crop} tone={TONES[index % TONES.length]} isOpen={gift.isOpen} /></div>
        </WheelCard>
      ))}
    </motion.div>
  );
}

/** For a post without prompt cards: its cover rises from the bottom instead of the wheel. */
function RisingCover({ post }: { post: KolPost }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? false : { y: 320, rotate: 5 }}
      animate={{ y: 0, rotate: -2 }}
      transition={{ duration: 1.3, delay: 0.15, ease: EASE_OUT }}
      className="mx-auto mt-auto h-[15rem] w-[min(88%,46rem)] overflow-hidden rounded-t-[2rem] bg-white p-2 pb-0 shadow-[0_18px_60px_-18px_rgba(6,20,80,0.6)] lg:h-[min(18rem,34svh)]"
    >
      <span className="block size-full overflow-hidden rounded-t-[1.6rem]"><PostCover post={post} eager /></span>
    </motion.div>
  );
}

function Hero({ title, post, gate, giftId, formRef }: { title: string; post: KolPost; gate: GateBlock; giftId: string; formRef: React.RefObject<HTMLDivElement | null> }) {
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
      {post.cards?.length ? <Wheel cards={post.cards} /> : <RisingCover post={post} />}
    </header>
  );
}

/** One section. Its heading stays beside the text on wide screens; a set of prompts gets the whole width in two columns. */
function Part({ section, post, children, className = 'pt-18 lg:pt-28' }: { section: Section; post: KolPost; children?: React.ReactNode; className?: string }) {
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

/** What the email opens, laid out as tiles. The contents come from the list above the email box in the post. */
function Inside({ section, gate, post, onAsk }: { section: Section; gate: GateBlock; post: KolPost; onAsk: () => void }) {
  const parts = giftParts(section.blocks);
  const teaser = <p className="max-h-52 select-none overflow-hidden whitespace-pre-wrap text-[1.05rem] font-medium leading-relaxed [mask-image:linear-gradient(to_bottom,black_30%,transparent)]">{gate.preview}</p>;
  const openButton = (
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
  const split = (name: string) => {
    const count = name.match(/^(\d+)\s+(.+)$/);
    return { number: count?.[1], title: count ? capital(count[2]) : name };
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
        <div className="hidden shrink-0 lg:block">{openButton}</div>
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
          return (
            <Reveal key={part.name} delay={0.07 * index} className={`flex flex-col justify-between gap-5 rounded-[2.1rem] p-6 lg:p-7 ${tiles.length === 1 ? 'lg:col-span-6' : index < tiles.length - wideTiles ? 'lg:col-span-2' : 'lg:col-span-3'} ${['bg-kol-butter', 'bg-kol-mint', 'bg-kol-pink'][index] ?? 'bg-kol-lilac'}`}>
              {number ? <span className={NUMBER}>{number}</span> : isFullPrompt ? <div aria-hidden="true" className="rounded-[1.4rem] bg-white px-4 pt-4 max-lg:order-2 [&_p]:max-h-36 [&_p]:text-[0.98rem] lg:[&_p]:max-h-28">{teaser}</div> : <FolderGit2 aria-hidden="true" className="size-16 text-kol-blue" strokeWidth={1.8} />}
              <div>
                <h3 className={TITLE}>{title}</h3>
                <p className="mt-2 text-pretty text-[1.05rem] leading-relaxed text-kol-ink/85">{capital(part.text)}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-6 lg:hidden">{openButton}</div>
    </section>
  );
}

function OpenedGift({ section, gate, post }: { section: Section; gate: GateBlock; post: KolPost }) {
  const gift = useGift();
  const parts: Section[] = gate.isPage ? parseArticle(gift.text).sections : [{ id: 'qua-cua-ban', title: 'Prompt đầy đủ', blocks: [{ kind: 'prompt', long: true, texts: [{ text: gift.text }] }] }];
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
          <Art name="gift" className="absolute -top-24 left-4 w-32 sm:-top-28 sm:left-8 sm:w-36" />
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
  const isPicture = (block: Block) => block.kind === 'image';
  // Beside the opening words: the before and after, or else the first picture.
  const picture = post.compare ? undefined : article.intro.find(isPicture);
  const extra = article.intro.filter(block => block.kind !== 'text' && block !== play && block !== picture && !(block.kind === 'image' && block.src === post.compare?.src));
  const isCredits = (part: Section) => part.title === 'Nguồn';
  const [first, ...others] = article.sections.filter(part => part !== section && !isCredits(part));
  const credits = article.sections.find(isCredits);
  const afterGate = gate.isPage ? section.blocks.slice(section.blocks.indexOf(gate) + 1) : [];
  const inside = <Inside section={section} gate={gate} post={post} onAsk={ask} />;

  return (
    <>
      <SiteNav
        action={
          <button type="button" onClick={() => (isOpen ? goTo(section.id) : ask())} className={`ml-1 flex h-12 items-center rounded-full px-6 text-[1rem] font-extrabold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink ${BUTTER}`}>
            {isOpen ? 'Quà của bạn' : 'Mở quà'}
          </button>
        }
      />
      <Hero title={keepNames(post.title)} post={post} gate={gate} giftId={section.id} formRef={heroForm} />
      <main className="relative -mt-9 rounded-t-[2.25rem] bg-white lg:rounded-t-[3rem]">
        <div className={PAGE}>
          {isOpen && <OpenedGift section={section} gate={gate} post={post} />}
          <section className={`pt-14 [container-type:inline-size] lg:pt-24 ${post.compare || picture ? 'lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16' : ''}`}>
            {texts[0] && <p className="max-w-[44rem] text-pretty text-[clamp(1.6rem,6.8cqw,2.1rem)] font-extrabold leading-[1.16] tracking-[-0.03em] lg:self-end">{texts[0].text}</p>}
            {post.compare && <Compare compare={post.compare} className="mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0" />}
            {picture && <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mt-9"><Blocks blocks={[picture]} post={post} /></div>}
            <div className="mt-6 max-w-[43rem] lg:mt-2">
              <Blocks blocks={[...texts.slice(1), ...extra]} post={post} />
              {play && <PlayButton label={play.label} href={play.href} className="lg:mt-3" />}
            </div>
          </section>
          {gate.isPage && !isOpen && inside}
          {first && <Part section={first} post={post} />}
          {!gate.isPage && !isOpen && inside}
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
          <AskBar title={section.title} post={post} isShown={hasScrolled && !isHeroForm && !isPastLastForm && !isAsking} onAsk={() => setIsAsking(true)} />
          <AskSheet gate={gate} isShown={isAsking} onClose={() => setIsAsking(false)} />
        </>
      )}
    </>
  );
}
