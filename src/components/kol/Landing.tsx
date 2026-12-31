import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Art, FloatingArt, hasArt, type ArtName } from './Art';
import { keepNames } from './blog/post';
import { Contact } from './Contact';
import { featuredLinks, resolveAsset, work } from './data';
import { EASE_OUT, Reveal, StretchHeading } from './motion';
import { PostCover } from './PostCover';
import { postHref, posts, type KolPost } from './posts';
import { useWide } from './useWide';

const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;
const press = { whileTap: { scale: 0.97 }, transition: { type: 'spring', stiffness: 420, damping: 26 } } as const;
const PAGE = 'mx-auto max-w-[90rem] px-4 [container-type:inline-size] lg:px-12';
const games = posts.filter(post => post.series === 'game');
/** The series reads from its first episode. */
const episodes = posts.filter(post => post.series === 'app').reverse();

/** Phones: heading, then cards. Wide screens: the heading waits on the left while its cards scroll by. */
function Group({ lines, text, art, children }: { lines: string[]; text: string; art: ArtName; children: React.ReactNode }) {
  // On phones the picture sits beside the heading, when the heading leaves room for it.
  const hasRoom = lines.every(line => line.length < 10);
  return (
    <div className="lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-14">
      <div className="relative px-1 lg:sticky lg:top-28 lg:self-start lg:px-0">
        <StretchHeading lines={lines} />
        <p className="mt-3 max-w-[22rem] text-pretty text-[1.05rem] leading-relaxed text-kol-ink/80 lg:mt-4">{text}</p>
        <FloatingArt name={art} depth={0.7} turn={4} className={`max-lg:absolute max-lg:-top-9 max-lg:right-0 max-lg:w-[28%] max-lg:max-w-52 lg:mt-7 lg:w-[12.5rem] xl:w-[15.5rem] ${hasRoom ? '' : 'max-lg:hidden'}`} />
      </div>
      <div className="mt-6 min-w-0 lg:mt-0">{children}</div>
    </div>
  );
}

function GameCard({ game, index, stack }: { game: KolPost; index: number; stack: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isWide = useWide();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 1.28, 1]);
  // On phones the next card slides over this one.
  const covered = index < games.length - 1 && !reduced && !isWide;
  const cover = () => (covered ? Math.min(1, Math.max(0, (stack.get() * (games.length - 1) - index - 0.1) / 0.9)) : 0);
  // Wide screens show two in a row. With an odd number, the newest lies across the top.
  const isLead = index === 0 && games.length % 2 === 1;
  const cardScale = useTransform(() => 1 - cover() * 0.1);
  const shade = useTransform(() => cover() * 0.6);

  return (
    <div ref={ref} className={`max-lg:sticky lg:h-full ${isLead ? 'lg:col-span-2' : ''}`} style={{ top: `calc(1rem + ${index * 14}px)` }}>
      <motion.div className="h-full origin-top" style={{ scale: cardScale }}>
        <Reveal delay={isWide ? index * 0.1 : 0} className="h-full">
          <motion.a
            {...press}
            href={postHref(game)}
            className={`group relative flex h-[min(74svh,620px)] flex-col overflow-hidden rounded-[2rem] p-2.5 outline-none focus-visible:ring-4 focus-visible:ring-kol-blue ${isLead ? 'lg:h-[25rem] lg:flex-row' : 'lg:h-[33rem]'} ${game.tone}`}
          >
            <span className={`block min-h-0 flex-1 overflow-hidden rounded-[1.5rem] ${isLead ? 'lg:flex-[6] xl:flex-[7]' : ''}`}>
              <motion.span className="block size-full" style={{ scale: imageScale }}><PostCover post={game} /></motion.span>
            </span>
            <span className={`block px-2.5 pb-3 pt-5 lg:px-4 lg:pb-3.5 lg:pt-5 ${isLead ? 'lg:flex lg:flex-[5] lg:flex-col lg:items-start lg:justify-end lg:pl-7' : ''}`}>
              <span className={`block text-balance text-[clamp(2.6rem,13.4cqw,4rem)] font-black leading-[0.9] tracking-[-0.04em] [font-stretch:78%] ${isLead ? 'lg:text-[2.75rem] xl:text-[3.75rem]' : 'lg:text-[2.75rem]'}`}>{game.name}</span>
              <span className="mt-2.5 block text-balance text-[1.1rem] font-bold leading-tight">{keepNames(game.title.replace(`${game.name}: `, ''))}</span>
              <span className="mt-1.5 block max-w-md text-pretty text-[0.98rem] leading-snug text-kol-ink/85">{game.description}</span>
              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-kol-blue py-3 pl-5 pr-4 text-base font-bold text-white transition-colors duration-300 group-hover:bg-kol-blue-deep">
                {game.action}
                <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </span>
            </span>
            <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-kol-sky" style={{ opacity: shade }} />
          </motion.a>
        </Reveal>
      </motion.div>
    </div>
  );
}

function Games() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <Group art="arcade" lines={['Làm game', 'bằng AI']} text="Prompt thật mình đã dùng, kèm bản chơi thử ngay trên trình duyệt.">
      <div ref={ref} className="space-y-6 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-5 lg:space-y-0">
        {games.map((game, index) => <GameCard key={game.slug} game={game} index={index} stack={scrollYProgress} />)}
      </div>
    </Group>
  );
}

/** Phones: a row to swipe. Wide screens: two lying cards beside a tall one. */
function Episodes() {
  return (
    <Group art="toolbox" lines={['Series App/', 'Repo Hữu Ích']} text="App, repo và bài benchmark đáng để bạn thử.">
      <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-5 lg:overflow-visible lg:p-0 [&::-webkit-scrollbar]:hidden">
        {episodes.map((episode, index) => {
          const isTall = index % 3 === 2;
          return (
            <motion.a
              key={episode.slug}
              href={postHref(episode)}
              {...(episode.href ? newTab : {})}
              className={`group flex w-[17.5rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] outline-none focus-visible:ring-4 focus-visible:ring-kol-blue lg:w-auto lg:p-2 ${episode.tone} ${isTall ? 'lg:col-start-2 lg:row-span-2 lg:row-start-1' : 'lg:min-h-[13rem] lg:flex-row'}`}
              initial={{ opacity: 0, x: 90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.9, delay: index * 0.09, ease: EASE_OUT }}
              whileTap={{ scale: 0.97 }}
            >
              <span className={`block overflow-hidden max-lg:aspect-[16/11] lg:rounded-[1.35rem] ${isTall ? 'lg:min-h-0 lg:flex-1' : 'lg:w-[48%] lg:shrink-0'}`}><PostCover post={episode} /></span>
              <span className={`flex flex-col p-5 max-lg:flex-1 ${isTall ? '' : 'lg:flex-1 lg:justify-center'}`}>
                <span className="text-balance text-xl font-extrabold leading-[1.12] tracking-[-0.02em] lg:text-[1.4rem]">
                  {episode.name}
                  {episode.href && <ArrowUpRight aria-hidden="true" className="ml-1 inline size-[0.95em] align-[-0.1em]" strokeWidth={2.6} />}
                </span>
                <span className="mt-2 text-pretty text-[0.98rem] leading-snug text-kol-ink/80">{episode.description}</span>
              </span>
            </motion.a>
          );
        })}
      </div>
    </Group>
  );
}

function FeaturedLinks() {
  const { antibot, techiesLab, heyTechiee } = featuredLinks;
  const arrow = <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />;
  const tile = 'group flex h-full flex-col overflow-hidden rounded-[1.75rem] p-4 outline-none focus-visible:ring-4 lg:min-h-[17rem] lg:p-5';
  return (
    <Group art="link" lines={['Link', 'nổi bật']} text="Sản phẩm mình đang làm và cộng đồng để bạn vào chơi cùng.">
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,5fr)] lg:gap-5">
        <Reveal>
          <motion.a {...press} {...newTab} href={antibot.href} className={`${tile} bg-kol-pink focus-visible:ring-kol-blue`}>
            <span className="flex justify-end">{arrow}</span>
            <motion.img
              src={resolveAsset(antibot.image)}
              alt=""
              width={480}
              height={480}
              loading="lazy"
              className="mx-auto w-[76%] max-w-56 lg:-mt-4 lg:w-28"
              animate={{ y: [0, -7, 0], rotate: [-2.5, 2.5, -2.5] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="mt-auto block pt-4 text-xl font-extrabold leading-none tracking-[-0.02em]">{antibot.title}</span>
            <span className="mt-2 block text-[0.95rem] leading-snug text-kol-ink/80">{antibot.description}</span>
          </motion.a>
        </Reveal>
        <Reveal delay={0.08}>
          <motion.a {...press} {...newTab} href={techiesLab.href} className={`${tile} bg-kol-blue text-white focus-visible:ring-kol-ink`}>
            <span className="flex justify-end">{arrow}</span>
            <span className="mx-auto block aspect-square w-[76%] max-w-56 overflow-hidden lg:-mt-4 lg:w-28">
              <img src={resolveAsset(techiesLab.image)} alt="" width={640} height={640} loading="lazy" className="size-full scale-[1.7] object-cover mix-blend-screen transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[2]" />
            </span>
            <span className="mt-auto block pt-4 text-xl font-extrabold leading-none tracking-[-0.02em]">{techiesLab.title}</span>
            <span className="mt-2 block text-[0.95rem] leading-snug">{techiesLab.description}</span>
          </motion.a>
        </Reveal>
        <Reveal delay={0.16} className="col-span-2 lg:col-span-1">
          <motion.a {...press} {...newTab} href={heyTechiee.href} className="group flex h-full items-center gap-4 rounded-[1.75rem] bg-kol-sky p-4 outline-none focus-visible:ring-4 focus-visible:ring-kol-blue lg:flex-col-reverse lg:items-stretch lg:justify-between lg:p-5">
            <img src={resolveAsset(heyTechiee.image)} alt="" width={128} height={128} loading="lazy" className="size-24 shrink-0 rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105" />
            <span className="min-w-0 flex-1 lg:flex-none">
              <span className="flex items-start justify-between gap-3 text-balance text-lg font-extrabold leading-[1.1] tracking-[-0.02em] lg:text-xl">{heyTechiee.title}{arrow}</span>
              <span className="mt-2 block text-pretty text-[0.95rem] leading-snug text-kol-ink/80">{heyTechiee.description}</span>
            </span>
          </motion.a>
        </Reveal>
      </div>
    </Group>
  );
}

/**
 * Phones: one card under another. Wide screens: three slanted panels side by side; the one you point at, tap or
 * reach with the keyboard opens and pushes the others aside.
 */
function Services() {
  const [active, setActive] = useState(0);
  const isWide = useWide();
  const count = work.services.length;
  return (
    <ul className="mt-9 space-y-3.5 [--slant:4.5rem] lg:mt-14 xl:[--slant:6rem] lg:flex lg:h-[30rem] lg:space-y-0 lg:overflow-hidden lg:rounded-[2.75rem]">
      {work.services.map((service, index) => {
        const isActive = index === active;
        const { example } = service;
        const name = 'block text-balance text-[1.85rem] font-extrabold leading-[1.02] tracking-[-0.035em] lg:text-[1.6rem] xl:text-[2.1rem]';
        // Straight on the outside, slanted where two panels meet.
        const left = index ? 'var(--slant)' : '0px';
        const right = index < count - 1 ? 'calc(100% - var(--slant))' : '100%';
        const shown = `transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'lg:duration-700 lg:delay-200' : 'lg:invisible lg:translate-y-6 lg:opacity-0 lg:duration-200'}`;
        return (
          <li
            key={service.name}
            onPointerEnter={event => event.pointerType === 'mouse' && setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            style={{ '--panel': `polygon(0 0, ${right} 0, 100% 100%, ${left} 100%)`, '--grow': isActive ? 2.4 : 1 } as React.CSSProperties}
            className={`relative text-kol-ink max-lg:overflow-hidden max-lg:rounded-[2rem] max-lg:p-6 lg:min-w-0 lg:[flex:var(--grow)_1_0%] lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:[clip-path:var(--panel)] ${index ? 'lg:-ml-[calc(var(--slant)-0.7rem)]' : ''} ${service.tone}`}
          >
            <div className={`relative z-10 lg:absolute lg:top-8 ${index ? 'lg:left-9 xl:left-11' : 'lg:left-6 xl:left-8'}`}>
              <h3 className={hasArt(service.art) ? 'max-lg:min-h-24 max-lg:max-w-[11rem]' : ''}>
                {isWide ? <button type="button" aria-expanded={isActive} className={`${name} w-[9rem] rounded-lg text-left xl:w-[11.5rem] outline-none focus-visible:ring-4 focus-visible:ring-kol-blue`}>{service.name}</button> : <span className={name}>{service.name}</span>}
              </h3>
              <p className={`mt-3 max-w-[25rem] text-pretty text-[1.08rem] leading-relaxed lg:mt-4 lg:w-[23rem] xl:w-[25rem] ${index ? 'lg:ml-5 xl:ml-7' : ''} ${shown}`}>{service.text}</p>
            </div>
            {/* The example: a row on phones; on wide screens a caption with the page leaning in the corner. */}
            <a href={example.href} {...newTab} className="group mt-5 flex items-center gap-4 rounded-[1.5rem] bg-white p-2 pr-4 outline-none max-lg:focus-visible:ring-4 max-lg:focus-visible:ring-kol-blue lg:static lg:mt-0 lg:block lg:bg-transparent lg:p-0">
              <span className={`block h-20 w-26 shrink-0 lg:absolute lg:-bottom-8 lg:-right-4 lg:h-auto lg:w-[25vw] lg:origin-bottom-right lg:transition-transform lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:[aspect-ratio:16/11] xl:w-[min(28rem,27vw)] ${isActive ? 'lg:-rotate-3 lg:group-hover:-rotate-1 lg:group-hover:scale-[1.03]' : 'lg:pointer-events-none lg:translate-x-[12%] lg:translate-y-[22%] lg:rotate-3'}`}>
                {/* Wide screens: the object sits on the top edge of the page. */}
                <Art name={service.art} className={`absolute bottom-[96%] !h-[56%] !w-auto max-w-none transition-[left] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] max-lg:hidden ${isActive ? 'left-[27%]' : 'left-[9%]'}`} />
                <img src={resolveAsset(example.image)} alt="" loading="lazy" className="relative size-full rounded-[1.1rem] object-cover lg:rounded-[1.5rem] lg:shadow-[0_24px_60px_-24px_rgba(14,27,77,0.55)]" style={{ objectPosition: example.focus }} />
              </span>
              <span className={`min-w-0 lg:absolute lg:bottom-8 lg:z-10 lg:w-[15rem] lg:rounded-[1.5rem] lg:bg-white lg:p-5 lg:group-focus-visible:ring-4 lg:group-focus-visible:ring-kol-blue xl:w-[18.5rem] ${index ? 'lg:left-[calc(var(--slant)+1.25rem)]' : 'lg:left-8'} ${shown}`}>
                <span className="block text-balance text-[1.02rem] font-extrabold leading-tight tracking-[-0.015em] lg:text-[1.1rem]">
                  {example.name}
                  <ArrowUpRight aria-hidden="true" className="ml-1 inline size-4 text-kol-blue transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.8} />
                </span>
                <span className="mt-1 block text-pretty text-[0.93rem] leading-snug text-kol-ink/80 lg:mt-1.5 lg:text-[0.98rem]">{example.text}</span>
              </span>
            </a>
            <Art name={service.art} className="pointer-events-none absolute right-4 top-4 !h-26 !w-auto lg:hidden" />
          </li>
        );
      })}
    </ul>
  );
}

function Work() {
  return (
    <section id="minh-lam-gi" className="relative -mt-9 scroll-mt-0 rounded-t-[2.25rem] bg-kol-blue pb-24 pt-14 text-white lg:-mt-12 lg:rounded-t-[3rem] lg:pb-36 lg:pt-24">
      <div className={PAGE}>
        <div className="px-1 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end lg:gap-16 lg:px-0">
          <StretchHeading lines={['Đưa AI', 'vào việc thật']} className="lg:!text-[3.75rem]" />
          <Reveal><p className="mt-5 max-w-[36rem] text-pretty text-[1.12rem] leading-relaxed lg:mt-0 lg:text-[1.2rem]">{work.intro}</p></Reveal>
        </div>
        <Services />
        <div className="relative mt-14 px-1 lg:mt-24 lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)] lg:gap-10 lg:px-0 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-14">
          <div className="mb-5 flex items-end justify-between lg:mb-0 lg:flex-col lg:items-start lg:justify-start lg:gap-5">
            <h3 className="text-[1.9rem] font-extrabold leading-none tracking-[-0.035em] lg:pt-5 lg:text-[2.35rem]">Giải thưởng</h3>
            <FloatingArt name="trophy" depth={0.6} turn={4} className="w-28 lg:w-44" />
          </div>
          <ul className="divide-y divide-white/25 border-y border-white/25 lg:self-start">
            {work.awards.map((award, index) => (
              <li key={award.name}>
                <Reveal delay={index * 0.07} className="py-4 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-baseline lg:gap-8 lg:py-5">
                  <p className="text-[1.25rem] font-extrabold leading-tight tracking-[-0.025em] lg:text-[1.45rem]">{award.place}</p>
                  <p className="mt-1 text-[1.05rem] leading-snug lg:mt-0">{award.name}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The scooter stands on the edge of the white sheet. It drives in from the right, and rides on to the left as the page scrolls. */
function Rider() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const smooth = useSpring(scrollY, { stiffness: 90, damping: 22 });
  const x = useTransform(() => (reduced ? '0vw' : `${Math.min(1, smooth.get() / 900) * -48}vw`));
  if (!hasArt('scooter')) return null;
  return (
    <motion.div aria-hidden="true" className="pointer-events-none absolute bottom-[calc(100%-0.35rem)] right-6 w-32 lg:right-auto lg:left-[41%] lg:w-[min(13.5rem,15vw)]" style={{ x }}>
      <motion.div initial={reduced ? false : { x: '75vw' }} animate={{ x: 0 }} transition={{ delay: 1.5, duration: 1.7, ease: EASE_OUT }}>
        <motion.div className="origin-[80%_100%]" initial={reduced ? false : { rotate: 7 }} animate={{ rotate: 0 }} transition={{ delay: 2.5, type: 'spring', stiffness: 190, damping: 8 }}>
          <Art name="scooter" eager className="w-full" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Landing() {
  return (
    <main className="relative z-10">
      <section id="tai-nguyen" aria-label="Tài nguyên" className="relative -mt-9 scroll-mt-0 rounded-t-[2.25rem] bg-white pb-28 pt-12 lg:-mt-12 lg:rounded-t-[3rem] lg:pb-36 lg:pt-16">
        <Rider />
        <div className={`${PAGE} space-y-20 overflow-x-clip lg:space-y-28`}>
          <Games />
          <Episodes />
          <FeaturedLinks />
        </div>
      </section>
      <Work />
      <Contact id="lien-he" title={work.contact.title} text={work.contact.text} art="clock" />
    </main>
  );
}
