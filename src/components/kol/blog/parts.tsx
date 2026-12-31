import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Lock, MoveHorizontal, Play } from 'lucide-react';
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import sizes from 'virtual:picture-sizes';
import { featuredLinks, resolveAsset } from '../data';
import { ACCENT_CLIP, EASE_OUT, Reveal } from '../motion';
import { PostCover } from '../PostCover';
import { postHref, posts, type Crop, type KolPost } from '../posts';
import { keepNames, type Block, type CompareBlock, type FileBlock, type GateBlock, type PromptBlock } from './post';

export const TONES = ['bg-kol-sky', 'bg-kol-pink', 'bg-kol-mint', 'bg-kol-butter', 'bg-kol-lilac'];
/** Section titles of a post. */
export const H2 = 'text-balance text-[clamp(2.2rem,9.6cqw,3.1rem)] font-black leading-[1] tracking-[-0.04em] [font-stretch:104%]';
/** Links to a spot stop below the nav. */
export const SPOT = 'scroll-mt-24 lg:scroll-mt-28';

const isExternal = (href: string) => /^https?:\/\//.test(href);
const linkTo = (href: string) => (isExternal(href) || href.startsWith('#') ? href : resolveAsset(href));
const outside = (href: string) => (isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {});

export function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}

/** Text with links, bold and code. A bare address becomes a link too. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*|https?:\/\/[^\s<>()]+[^\s<>().,;:!?])/).map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/) ?? (isExternal(part) ? [part, part.replace(/^https?:\/\//, ''), part] : null);
        if (link) {
          return (
            <a key={index} href={linkTo(link[2])} {...outside(link[2])} className="rounded font-semibold text-kol-blue-deep underline decoration-kol-blue/35 decoration-2 underline-offset-4 outline-none transition [overflow-wrap:anywhere] hover:decoration-kol-blue focus-visible:ring-4 focus-visible:ring-kol-blue">
              {link[1]}
            </a>
          );
        }
        if (/^`.+`$/.test(part)) return <code key={index} className="rounded-md bg-kol-sky box-decoration-clone px-1.5 py-0.5 font-kol text-[0.94em] font-semibold [overflow-wrap:anywhere]">{part.slice(1, -1)}</code>;
        if (/^\*\*.+\*\*$/.test(part)) return <strong key={index} className="font-bold text-kol-ink">{part.slice(2, -2)}</strong>;
        return part;
      })}
    </>
  );
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Browsers inside Instagram and TikTok can block the clipboard API.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

export function CopyButton({ text, label = 'Chép prompt', className = 'bg-kol-blue text-white hover:bg-kol-blue-deep' }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await copyText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-bold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink ${copied ? 'bg-kol-ink text-white' : className}`}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? 'Đã chép' : label}</span>
    </motion.button>
  );
}

/** A square cut out of one of the post's pictures. */
export function Cropped({ crop, className = '' }: { crop: Crop; className?: string }) {
  return (
    <span aria-hidden="true" className={`relative block aspect-square overflow-hidden bg-kol-sky ${className}`}>
      <img
        src={resolveAsset(crop.src)}
        alt=""
        draggable={false}
        className="absolute h-auto max-w-none select-none"
        style={{ width: `${(1200 / crop.size) * 100}%`, left: `${(-crop.x / crop.size) * 100}%`, top: `${(-crop.y / crop.size) * 100}%` }}
      />
    </span>
  );
}

/** One prompt drawn as a card: a cut of the game, its number and its name. */
export function DeckCard({ number, name, crop, tone, isOpen }: { number: number; name: string; crop: Crop; tone: string; isOpen: boolean }) {
  return (
    <div className={`relative flex flex-col rounded-[1.6rem] p-2 text-kol-ink shadow-[0_18px_40px_-18px_rgba(6,20,80,0.55)] [container-type:inline-size] ${tone}`}>
      <Cropped crop={crop} className="w-full rounded-[1.15rem]" />
      <span className="absolute right-3.5 top-3.5 flex size-8 items-center justify-center rounded-full bg-white text-kol-blue">
        {isOpen ? <Check className="size-4.5" strokeWidth={3} /> : <Lock className="size-4" strokeWidth={2.6} />}
      </span>
      <div className="flex flex-1 flex-col justify-between px-1.5 pb-1.5 pt-2.5">
        <span className="text-[34cqw] font-black leading-[0.8] tracking-[-0.05em] text-kol-blue [font-stretch:70%]">{number}</span>
        <span className="mt-2.5 text-[11.5cqw] font-extrabold leading-[1.05] tracking-[-0.025em]">{name}</span>
      </div>
    </div>
  );
}

/** Two layers with a seam between them that has the slant of the accent mark. `seam` is its place, in percent from the left. */
export function Split({ before, after, seam, slant = 5 }: { before: React.ReactNode; after: React.ReactNode; seam: MotionValue<number>; slant?: number }) {
  const topX = useTransform(seam, at => at - slant);
  const bottomX = useTransform(seam, at => at + slant);
  const cut = useMotionTemplate`polygon(-10% 0, ${topX}% 0, ${bottomX}% 100%, -10% 100%)`;
  const line = useMotionTemplate`polygon(calc(${topX}% - 3px) 0, calc(${topX}% + 3px) 0, calc(${bottomX}% + 3px) 100%, calc(${bottomX}% - 3px) 100%)`;
  return (
    <>
      <div className="absolute inset-0">{after}</div>
      <motion.div className="absolute inset-0" style={{ clipPath: cut }}>{before}</motion.div>
      <motion.div aria-hidden="true" className="absolute inset-0 bg-white" style={{ clipPath: line }} />
    </>
  );
}

/** Before and after on top of each other. Drag, tap or use the arrow keys. */
function Compare({ before, after, ratio, caption, delay = 0, className = '' }: { before: React.ReactNode; after: React.ReactNode; ratio: string; caption: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '0px 0px -30% 0px' });
  const [value, setValue] = useState(50);
  const target = useMotionValue(reduced ? 50 : 96);
  const spring = useSpring(target, { stiffness: 700, damping: 54 });
  const seam = reduced ? target : spring;
  const handle = useMotionTemplate`${seam}%`;

  // Sweeps in once, so people see it moves.
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(target, 50, { duration: 1.5, delay, ease: EASE_OUT });
    return () => controls.stop();
  }, [inView, reduced, target, delay]);

  const move = (to: number) => {
    const next = Math.min(96, Math.max(4, to));
    setValue(Math.round(next));
    // Also ends the sweep, if it's still going.
    target.jump(next);
  };
  const follow = (event: React.MouseEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    move(((event.clientX - box.left) / box.width) * 100);
  };
  const label = 'pointer-events-none absolute bottom-3.5 rounded-full px-3.5 py-1 text-[0.95rem] font-bold transition-opacity duration-300 sm:bottom-5';

  return (
    <figure className={className}>
      <div
        ref={ref}
        onPointerDown={event => {
          if (event.button) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          start.current = { x: event.clientX, y: event.clientY };
          if (event.pointerType === 'mouse') follow(event);
        }}
        onPointerMove={event => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          // A finger going up or down is scrolling the page.
          const isSideways = Math.abs(event.clientX - start.current.x) > Math.abs(event.clientY - start.current.y);
          if (event.pointerType === 'mouse' || isSideways) follow(event);
        }}
        onClick={follow}
        className="relative cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[1.75rem] bg-kol-ink sm:rounded-[2.25rem]"
        style={{ aspectRatio: ratio }}
      >
        <Split before={before} after={after} seam={seam} />
        <motion.span aria-hidden="true" className="absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-kol-blue shadow-[0_10px_30px_-8px_rgba(6,20,80,0.6)]" style={{ left: handle }}>
          <MoveHorizontal className="size-6" strokeWidth={2.4} />
        </motion.span>
        <span aria-hidden="true" className={`left-3.5 bg-white sm:left-5 ${label} ${value < 24 ? 'opacity-0' : ''}`}>Trước</span>
        <span aria-hidden="true" className={`right-3.5 bg-kol-blue text-white sm:right-5 ${label} ${value > 78 ? 'opacity-0' : ''}`}>Sau</span>
        {/* For the keyboard and screen readers. Fingers and the mouse move the picture itself. */}
        <input type="range" min={4} max={96} step={2} value={value} aria-label={`Kéo để so trước và sau: ${caption}`} onChange={event => move(Number(event.target.value))} className="peer pointer-events-none absolute inset-0 size-full opacity-0" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-inset peer-focus-visible:ring-4 peer-focus-visible:ring-kol-butter" />
      </div>
      <figcaption className="mt-3.5 px-1 text-[0.98rem] leading-snug text-kol-ink/80">{caption}</figcaption>
    </figure>
  );
}

/** Before and after that come stacked in one picture. */
export function StackedCompare({ compare, className }: { compare: NonNullable<KolPost['compare']>; className?: string }) {
  const { src, caption, x, width, height, afterY } = compare;
  const half = (top: number) => (
    <img
      src={resolveAsset(src)}
      alt=""
      draggable={false}
      className="absolute h-auto max-w-none"
      style={{ width: `${(1200 / width) * 100}%`, left: `${(-x / width) * 100}%`, top: `${(-top / height) * 100}%` }}
    />
  );
  return <Compare before={half(0)} after={half(afterY)} ratio={`${width} / ${height}`} caption={caption} className={className} />;
}

/** Before and after in a picture each. */
export function PairCompare({ pair, delay, className }: { pair: CompareBlock; delay?: number; className?: string }) {
  const { width, height } = sizes[pair.after] ?? { width: 4, height: 5 };
  const picture = (src: string) => <img src={resolveAsset(src)} alt="" loading="lazy" draggable={false} className="size-full object-cover" />;
  return <Compare before={picture(pair.before)} after={picture(pair.after)} ratio={`${width} / ${height}`} caption={pair.caption} delay={delay} className={className} />;
}

/** A sheet of paper with a folded corner and the kind of file on it. */
export function FileIcon({ kind, className = '' }: { kind: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`relative flex aspect-[4/5] shrink-0 items-end justify-center rounded-[22%/18%] bg-kol-blue pb-[0.75em] font-black leading-none tracking-[-0.03em] text-white [clip-path:polygon(0_0,62%_0,100%_30%,100%_100%,0_100%)] ${className}`}>
      <span className="absolute right-0 top-0 h-[30%] w-[38%] rounded-bl-[30%] bg-[#9CC7FF]" />
      {kind}
    </span>
  );
}

/** A whole file: download it, copy it, or read it right here. */
function FileCard({ file, className = 'my-6' }: { file: FileBlock; className?: string }) {
  const { name, text } = file;
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  return (
    <div className={`rounded-[2.1rem] bg-kol-sky p-2 [container-type:inline-size] ${className}`}>
      <div className="flex flex-col gap-5 p-3 pb-4 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:p-4">
        <div className="flex min-w-0 items-center gap-4">
          <FileIcon kind={name.split('.').pop()!.toUpperCase()} className="w-15 text-[1.05rem]" />
          <div className="min-w-0">
            <p className="truncate text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em]">{name}</p>
            <p className="mt-0.5 text-balance text-[1rem] leading-snug text-kol-ink/85">{Math.max(1, Math.round(new Blob([text]).size / 1024))} KB, mở bằng app ghi chú nào cũng được</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 @2xl:shrink-0 @2xl:flex-nowrap">
          <motion.button type="button" onClick={download} whileTap={{ scale: 0.96 }} className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-kol-blue px-6 text-[1.08rem] font-extrabold text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink">
            <Download className="size-5" strokeWidth={2.6} />
            Tải file
          </motion.button>
          <CopyButton text={text} label="Chép cả file" className="min-h-14 flex-1 justify-center whitespace-nowrap bg-white text-kol-ink hover:text-kol-blue-deep" />
        </div>
      </div>
      <p tabIndex={0} className="max-h-96 overflow-y-auto whitespace-pre-wrap break-words rounded-[1.6rem] bg-white p-5 text-[0.98rem] font-medium leading-relaxed outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-kol-blue">{text}</p>
    </div>
  );
}

/** Wide and tall on phones, as wide as its words on computers. */
export function PlayButton({ label, href, className = '' }: { label: string; href: string; className?: string }) {
  return (
    <motion.a
      href={linkTo(href)}
      {...outside(href)}
      whileTap={{ scale: 0.97 }}
      className={`group flex min-h-18 items-center justify-between gap-5 rounded-full bg-kol-blue py-2 pl-7 pr-2 text-[1.25rem] font-extrabold tracking-[-0.02em] text-white outline-none transition-colors duration-300 hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink lg:inline-flex lg:min-h-16 lg:text-[1.15rem] ${className}`}
    >
      {label}
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-kol-butter text-kol-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 lg:size-12">
        {href.startsWith('/') ? <Play className="size-5.5 translate-x-0.5 fill-current" /> : <ArrowUpRight className="size-6" strokeWidth={2.6} />}
      </span>
    </motion.a>
  );
}

/** A prompt to copy, with its number, name and picture when it has them. */
export function PromptCard({ prompt, tone, crop, className = 'my-5' }: { prompt: PromptBlock; tone: string; crop?: Crop; className?: string }) {
  const { id, number, title, long, texts } = prompt;
  // A few words to type: the words and the button share a row.
  const isShort = !title && texts.length === 1 && texts[0].text.length < 60 && !texts[0].text.includes('\n');
  if (isShort) {
    return (
      <Reveal className={className}>
        <div className={`rounded-[1.9rem] p-2 ${tone}`}>
          <div className="flex flex-wrap items-center justify-end gap-x-3 rounded-[1.5rem] bg-white p-2.5 pl-5">
            <p className="min-w-0 grow basis-[9rem] break-words py-1.5 text-[1.15rem] font-bold leading-snug tracking-[-0.01em]">{texts[0].text}</p>
            <CopyButton text={texts[0].text} label="Chép" />
          </div>
        </div>
      </Reveal>
    );
  }
  return (
    <Reveal className={className}>
      <div id={id} className={`flex h-full flex-col rounded-[1.9rem] p-2 [container-type:inline-size] ${SPOT} ${tone}`}>
        {title && (
          // Narrow: number above the title, so long names fit. Wider: picture, number and title in one row.
          <div className={`flex items-center gap-4 p-2 pb-3.5 @md:gap-5 ${crop ? '' : 'pl-4'}`}>
            {crop && <Cropped crop={crop} className="w-20 shrink-0 rounded-[1.1rem] @xs:w-24 @xs:rounded-[1.25rem] @md:w-28" />}
            <div className="min-w-0 @md:flex @md:items-center @md:gap-5">
              {number && <span className="mb-1.5 block shrink-0 text-[3rem] font-black leading-[0.85] tracking-[-0.05em] text-kol-blue [font-stretch:70%] @md:mb-0 @md:text-[4rem] @md:leading-none">{number}</span>}
              <div className="min-w-0">
                <h3 className="text-[1.3rem] font-extrabold leading-[1.1] tracking-[-0.025em] @md:text-[1.5rem]">{title}</h3>
                {texts[0].note && <p className="mt-1 text-[1rem] leading-snug text-kol-ink/80">{texts[0].note}</p>}
              </div>
            </div>
          </div>
        )}
        {texts.map((part, index) => (
          <React.Fragment key={index}>
            {index > 0 && part.note && <p className="px-4 pb-3 pt-4 text-[1rem] leading-snug text-kol-ink/85"><Inline text={part.note} /></p>}
            <div className={`flex flex-col rounded-[1.5rem] bg-white ${index === texts.length - 1 ? 'flex-1' : ''} ${index > 0 && !part.note ? 'mt-2' : ''}`}>
              <p tabIndex={long ? 0 : undefined} className={`whitespace-pre-wrap break-words px-5 pt-5 text-[1.05rem] font-medium leading-relaxed outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-kol-blue lg:text-[1rem] ${long ? 'max-h-96 overflow-y-auto rounded-t-[1.5rem] pb-4' : ''}`}>{part.text}</p>
              <div className="mt-auto flex justify-end p-3"><CopyButton text={part.text} /></div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </Reveal>
  );
}

const TEXT = 'text-[1.08rem] leading-[1.68]';

/** Lays out the plain pieces of a post. */
export function Blocks({ blocks, post, firstTone = 0 }: { blocks: Block[]; post: KolPost; firstTone?: number }) {
  let prompts = firstTone;
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.kind) {
          case 'text':
            return <p key={index} className={`my-5 text-pretty text-kol-ink/90 ${TEXT}`}><Inline text={block.text} /></p>;
          case 'list':
            return block.ordered ? (
              <ol key={index} className="my-6 space-y-3.5">
                {block.items.map((item, at) => (
                  <li key={at} className={`flex gap-3.5 ${TEXT}`}>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-kol-sky text-[0.95rem] font-extrabold text-kol-blue-deep">{at + 1}</span>
                    <span className="min-w-0 pt-0.5 text-kol-ink/90"><Inline text={item} /></span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={index} className="my-6 space-y-3.5">
                {block.items.map((item, at) => (
                  <li key={at} className={`flex gap-3.5 ${TEXT}`}>
                    <span aria-hidden="true" className="mt-[0.62em] h-2 w-4 shrink-0 bg-kol-blue" style={{ clipPath: ACCENT_CLIP }} />
                    <span className="min-w-0 text-kol-ink/90"><Inline text={item} /></span>
                  </li>
                ))}
              </ul>
            );
          case 'quote':
            return <blockquote key={index} className={`my-6 rounded-[1.75rem] bg-kol-butter p-5 font-medium sm:p-6 ${TEXT}`}><Inline text={block.text} /></blockquote>;
          case 'image':
            return post.compare && block.src === post.compare.src ? (
              <StackedCompare key={index} compare={post.compare} className="my-9" />
            ) : (
              <Reveal key={index} className="my-9">
                <figure>
                  <img src={resolveAsset(block.src)} alt={block.alt} {...sizes[block.src]} loading="lazy" className="h-auto w-full rounded-[1.75rem] bg-kol-mist sm:rounded-[2.25rem]" />
                  {block.alt && <figcaption className="mt-3.5 px-1 text-[0.98rem] leading-snug text-kol-ink/80">{block.alt}</figcaption>}
                </figure>
              </Reveal>
            );
          case 'button':
            return <PlayButton key={index} label={block.label} href={block.href} className="my-7" />;
          case 'heading':
            return <h3 key={index} id={block.id} className={`mt-10 text-[1.55rem] font-extrabold leading-tight tracking-[-0.025em] ${SPOT}`}>{block.number && <span className="mr-2 text-kol-blue">{block.number}</span>}<Inline text={block.title} /></h3>;
          case 'prompt':
            return <PromptCard key={index} prompt={block} tone={TONES[prompts++ % TONES.length]} crop={post.cards?.find(card => card.name === block.title)?.crop} />;
          case 'code': {
            // "text" blocks are messages to paste into an AI tool, so they wrap instead of scrolling sideways.
            const isMessage = !block.language || block.language === 'text';
            return (
              <div key={index} className="my-6 overflow-hidden rounded-[1.75rem] bg-kol-mist">
                <pre className={`px-5 pt-5 leading-relaxed ${isMessage ? 'whitespace-pre-wrap break-words font-kol text-[1.02rem] font-medium' : 'overflow-x-auto font-mono text-[0.95rem]'}`}><code className={isMessage ? 'font-kol' : ''}>{block.text}</code></pre>
                <div className="flex justify-end p-3"><CopyButton text={block.text} label="Chép" /></div>
              </div>
            );
          }
          case 'compare':
            return <PairCompare key={index} pair={block} className="my-9" />;
          case 'file':
            return <FileCard key={index} file={block} />;
          case 'gate':
            return <React.Fragment key={index}>{gateNote(block)}</React.Fragment>;
        }
      })}
    </>
  );
}

/** The email box lives in the gift design. Anywhere else only its public preview shows. */
const gateNote = (block: GateBlock) => <p className={`my-6 whitespace-pre-wrap rounded-[1.75rem] bg-kol-lilac p-6 font-medium ${TEXT}`}>{block.preview}</p>;

/** Which section is being read (-1 before the first). */
export function useReading(ids: string[]) {
  const [active, setActive] = useState(-1);
  const key = ids.join('|');
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const tops = key.split('|').map(id => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity);
      setActive(tops.filter(top => top <= line).length - 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key]);
  return active;
}

/** What to read next, and the community. The same end for every post. */
export function Ending({ post }: { post: KolPost }) {
  const others = posts.filter(other => other !== post);
  const [first, ...rest] = [...others.filter(other => other.series === post.series), ...others.filter(other => other.series !== post.series)];
  const community = featuredLinks.heyTechiee;
  const tile = 'group relative flex flex-col overflow-hidden rounded-[2.1rem] outline-none focus-visible:ring-4 focus-visible:ring-kol-blue';
  const big = 'text-balance text-[clamp(1.6rem,7cqw,2.2rem)] font-extrabold leading-[1.05] tracking-[-0.03em]';
  const link = (item: KolPost) => ({ href: postHref(item), ...outside(postHref(item)) });
  return (
    <section className="py-20 [container-type:inline-size] lg:py-28">
      <h2 className={H2}>Xem tiếp</h2>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-3.5 lg:mt-10 lg:grid-cols-4 lg:gap-5">
        <Reveal className="col-span-2">
          {first.series === 'game' ? (
            <a {...link(first)} className={`${tile} h-full min-h-[22rem] justify-end text-white lg:min-h-[24rem]`}>
              <span className="absolute inset-0"><PostCover post={first} /></span>
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-kol-ink/90 via-kol-ink/35 via-45% to-transparent to-70%" />
              <span className={`relative p-6 lg:p-8 ${big}`}>{keepNames(first.title)}</span>
            </a>
          ) : (
            // A screenshot is too busy to write on.
            <a {...link(first)} className={`${tile} h-full min-h-[22rem] p-2 lg:min-h-[24rem] ${first.tone}`}>
              <span className="relative block min-h-44 flex-1 overflow-hidden rounded-[1.6rem]"><span className="absolute inset-0"><PostCover post={first} /></span></span>
              <span className={`px-4 pb-4 pt-5 lg:px-6 lg:pb-5 ${big}`}>{keepNames(first.title)}</span>
            </a>
          )}
        </Reveal>
        {rest.slice(0, 2).map((item, index) => (
          <Reveal key={item.slug} delay={0.07 * (index + 1)}>
            <a {...link(item)} className={`${tile} h-full p-2 ${item.tone}`}>
              <span className="block aspect-[16/11] overflow-hidden rounded-[1.6rem] lg:aspect-auto lg:min-h-0 lg:flex-1"><PostCover post={item} /></span>
              <span className="p-3 text-[1.1rem] font-extrabold leading-tight tracking-[-0.02em] sm:p-4 sm:text-[1.2rem]">{item.name}</span>
            </a>
          </Reveal>
        ))}
        <Reveal className="col-span-2 lg:col-span-4">
          <a href={community.href} target="_blank" rel="noopener noreferrer" className={`${tile} gap-6 bg-kol-blue p-6 text-white sm:flex-row sm:items-center sm:justify-between lg:p-8`}>
            <span>
              <span className="block text-balance text-[1.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] lg:text-[1.75rem]">{community.title}</span>
              <span className="mt-2 block max-w-[34rem] text-pretty text-[1.05rem] leading-relaxed">{community.description}</span>
            </span>
            <span className="flex size-14 shrink-0 items-center justify-center self-end rounded-full bg-kol-butter text-kol-ink transition-transform duration-500 group-hover:rotate-12 sm:self-center"><ArrowUpRight className="size-6" strokeWidth={2.6} /></span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
