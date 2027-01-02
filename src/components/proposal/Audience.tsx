import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import { Art, FloatingArt } from '../kol/Art';
import { Cutout } from '../kol/Cutout';
import { Sheet } from '../kol/Frame';
import { CountUp, EASE_OUT, Reveal } from '../kol/motion';
import { TikTokIcon } from '../TikTokIcon';
import { Bars, Columns, Ranges, Split, Squares } from './charts';
import { meta, tiktok, youtube } from './data';

const CARD = 'flex w-[84cqw] max-w-[24rem] shrink-0 snap-start flex-col rounded-[2rem] p-6 lg:w-auto lg:max-w-none lg:rounded-[2.25rem] lg:p-7 xl:p-8';

/** Phones: cards to swipe. Wide screens: a board of twelve columns. */
function Board({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`relative -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden ${className}`}>{children}</div>;
}

/** One chart. Its title says what the chart shows, and the chart takes the height that is left. */
function Panel({ title, note, className = '', children }: { title: string; note: string; className?: string; children: React.ReactNode }) {
  return (
    <Reveal className={`${CARD} bg-white ${className}`}>
      <h3 className="text-balance text-[1.5rem] font-extrabold leading-[1.08] tracking-[-0.03em] xl:text-[1.8rem]">{title}</h3>
      <p className="mt-2 text-pretty text-[1rem] leading-snug text-kol-ink/75">{note}</p>
      <div className="flex flex-1 flex-col justify-end pt-7 xl:pt-9">{children}</div>
    </Reveal>
  );
}

function Opening({ icon: Icon, platform, title, text, children }: { icon: React.ComponentType<{ className?: string }>; platform: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <>
      <p className="flex items-center gap-3 text-[1.35rem] font-black tracking-[-0.035em] lg:text-[1.6rem]"><span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full bg-kol-ink text-white lg:size-14"><Icon className="size-6 lg:size-7" /></span>{platform}</p>
      <h2 className="mt-5 max-w-[54rem] text-balance text-[clamp(2.1rem,10cqw,3.6rem)] font-black leading-[1] tracking-[-0.045em] [font-stretch:104%] lg:mt-7 lg:text-[min(4.6cqw,3.9rem)]">{title}</h2>
      <p className="mt-5 max-w-[44rem] text-pretty text-[1.1rem] leading-relaxed text-kol-ink/85 lg:text-[1.18rem]">{text}</p>
      {children}
    </>
  );
}

/** Numbers in a row, each with its name below. */
function Totals({ items, className = '' }: { items: Array<{ value: number | string; label: string }>; className?: string }) {
  return (
    <dl className={`grid gap-x-6 gap-y-5 ${className}`}>
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1.5 text-balance text-[1rem] leading-tight text-kol-ink/80">{label}</dt>
          <dd className="whitespace-nowrap text-[1.9rem] font-black leading-none tracking-[-0.045em] lg:text-[clamp(1.6rem,2.9cqw,2.5rem)]">{typeof value === 'number' ? <CountUp value={value} /> : value}</dd>
        </div>
      ))}
    </dl>
  );
}

const STEPS = ['bg-kol-mist', 'bg-kol-sky', 'bg-[#BBD6FF]', 'bg-kol-butter'];
const CUTS = [
  'xl:[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_100%,0_100%)]',
  'xl:[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_100%,2rem_100%)]',
  'xl:[clip-path:polygon(0_0,calc(100%-2rem)_0,100%_100%,2rem_100%)]',
  'xl:[clip-path:polygon(0_0,100%_0,100%_100%,2rem_100%)]',
];

/** One number leads to the next. The units differ, so the size of a step says nothing: a longer number only gets a wider one. */
function Funnel() {
  const { steps, facts } = youtube.funnel;
  return (
    <>
      <ol className="grid flex-1 grid-cols-2 gap-2 xl:flex xl:gap-0">
        {steps.map(({ value, label }, index) => (
          <li key={label} className={`flex flex-col justify-center max-xl:rounded-[1.25rem] max-xl:p-4 xl:flex-auto xl:py-7 ${STEPS[index]} ${CUTS[index]} ${index ? 'xl:-ml-6 xl:pl-12' : 'xl:rounded-l-[1.5rem] xl:pl-7'} ${index < steps.length - 1 ? 'xl:pr-10' : 'xl:rounded-r-[1.5rem] xl:pr-6'}`}>
            <p className="whitespace-nowrap text-[1.9rem] font-black leading-none tracking-[-0.05em] xl:text-[min(2.7cqw,2.35rem)]">{value}</p>
            {/* The number alone sets how wide the step is. */}
            <p className="mt-2 text-balance text-[0.98rem] font-semibold leading-[1.2] xl:w-0 xl:min-w-full">{label}</p>
          </li>
        ))}
      </ol>
      <ul className="mt-5 grid gap-x-8 gap-y-2 xl:grid-cols-2">
        {facts.map(({ value, label }) => <li key={label} className="text-[1.05rem] leading-snug"><b className="font-extrabold">{value}</b> {label}</li>)}
      </ul>
    </>
  );
}

export function YouTubePart() {
  const { formats, published, sources, funnel, typical, formatsOfReturning, gender, age } = youtube;
  return (
    <Sheet id="audience" tone="bg-kol-mist">
      <div className="relative lg:pr-[22rem]">
        <Opening icon={Youtube} platform="YouTube" title={youtube.title} text={youtube.text} />
        <motion.div className="absolute -bottom-32 right-[2%] hidden h-[31rem] lg:block" initial={{ y: 120, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE_OUT }}>
          <Cutout name="point" alt="An À Ha hào hứng chỉ tay lên các con số" className="h-full w-auto max-w-none" />
        </motion.div>
      </div>
      <Board>
        <Panel {...formats} className="lg:col-span-5"><Split parts={formats.parts} /></Panel>
        <Panel {...published} className="lg:-order-1 lg:col-span-7"><Squares parts={published.parts} /></Panel>
        <div className="contents lg:col-span-5 lg:flex lg:flex-col lg:gap-5">
          <Panel {...sources} className="lg:flex-1"><Bars parts={sources.parts} /></Panel>
          <Panel {...gender}><Split parts={gender.parts} /></Panel>
        </div>
        <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:gap-5">
          <Panel {...funnel} className="lg:flex-1"><Funnel /></Panel>
          <Panel {...typical}><Ranges {...typical} /></Panel>
        </div>
        <Panel {...age} className="lg:col-span-7"><Columns parts={age.parts} strong={age.strong} className="min-h-60" /></Panel>
        <Panel {...formatsOfReturning} className="lg:col-span-5"><Split parts={formatsOfReturning.parts} /></Panel>
      </Board>
    </Sheet>
  );
}

export function TikTokPart() {
  const { profile, months, totals, sources, viewers, gender, age, places, activeTime } = tiktok;
  return (
    <Sheet id="tiktok" tone="bg-kol-butter">
      <div className="relative lg:pr-[22rem]">
        <Opening icon={TikTokIcon} platform="TikTok" title={tiktok.title} text={tiktok.text}>
          <Totals items={profile} className="mt-8 grid-cols-3 max-lg:gap-x-4 lg:w-fit lg:grid-cols-[auto_auto_auto] lg:gap-x-14" />
        </Opening>
        <FloatingArt name="megaphone" depth={0.7} turn={4} className="absolute right-0 top-4 hidden w-[19rem] lg:block" />
      </div>
      <Board>
        <Panel {...months} className="lg:col-span-12">
          <Columns parts={months.parts} strong={['T12']} className="min-h-80 max-lg:hidden" />
          <div className="lg:hidden"><Bars isCompact parts={months.parts} of={242113} /></div>
          <p className="mt-5 text-[1.05rem] font-bold">{months.peak}</p>
          <Totals items={totals} className="mt-8 border-t-2 border-kol-ink/10 pt-7 max-lg:hidden lg:grid-cols-5" />
        </Panel>
        <Panel title="1.050.091 lượt xem và phản hồi" note={`365 ngày đến 24/07/2026`} className="lg:hidden"><Totals items={totals} className="grid-cols-1" /></Panel>
        <Panel {...sources} className="lg:col-span-7"><Bars parts={sources.parts} /></Panel>
        <Panel {...viewers} className="lg:col-span-5"><Split parts={viewers.parts} /><p className="mt-4 text-pretty text-[1.05rem] font-bold leading-snug">{viewers.text}</p></Panel>
        <Panel {...gender} className="lg:col-span-5"><Split parts={gender.parts} /></Panel>
        <Panel {...age} className="lg:col-span-7"><Columns parts={age.parts} strong={age.strong} className="min-h-60" /></Panel>
        <Panel title={places.title} note={places.note} className="lg:col-span-7">
          <ol className="flex flex-wrap gap-2">
            {places.names.map((name, index) => <li key={name} className={`rounded-full px-4.5 py-2.5 font-bold tracking-[-0.01em] lg:px-5 lg:py-3 ${index < 3 ? 'bg-kol-blue text-[1.2rem] text-white lg:text-[1.35rem]' : 'bg-kol-mist text-[1.05rem] lg:text-[1.15rem]'}`}>{name}</li>)}
          </ol>
        </Panel>
        <Panel {...activeTime} className="relative overflow-hidden lg:col-span-5">
          <Art name="moon" className="ml-auto !w-36 lg:!w-40" />
        </Panel>
      </Board>
    </Sheet>
  );
}

/** One account: its name, followers and totals in a row, and a board with what is behind them. */
function Account({ icon: Icon, platform, note, followers, totals, className = '', children }: { icon: React.ComponentType<{ className?: string }>; platform: string; note: string; followers: number; totals: React.ComponentProps<typeof Totals>['items']; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-x-14">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-kol-ink text-white"><Icon className="size-7" /></span>
          <h3 className="min-w-0 flex-1 text-[1.5rem] font-black leading-[1.05] tracking-[-0.035em] lg:text-[1.8rem]">{platform}<span className="mt-1 block text-[1rem] font-medium leading-tight tracking-normal text-kol-ink/75">{note}</span></h3>
          <p className="text-right text-[1.9rem] font-black leading-none tracking-[-0.045em] lg:text-[2.4rem]"><CountUp value={followers} /><span className="mt-1 block text-[1rem] font-medium tracking-normal">follower</span></p>
        </div>
        <Totals items={totals} className="grid-cols-2 max-lg:mt-7 lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:gap-x-4 lg:border-l-2 lg:border-kol-ink/10 lg:pl-8 xl:pl-14" />
      </div>
      <Board className="!mt-8">{children}</Board>
    </div>
  );
}

export function MetaPart() {
  const { instagram, facebook } = meta;
  const { views, interactions, hours, top, profile } = instagram;
  return (
    <Sheet id="meta" tone="bg-kol-lilac">
      <div className="relative lg:pr-[22rem]">
        <Opening icon={Instagram} platform="Instagram và Facebook" title={meta.title} text={meta.text} />
        <FloatingArt name="target" depth={0.7} turn={4} className="absolute right-4 top-2 hidden w-[16rem] lg:block" />
      </div>
      <Account icon={Instagram} platform="Instagram" {...instagram} className="mt-12 lg:mt-20">
        <Panel {...views} className="lg:col-span-4"><Split parts={views.parts} /><div className="mt-6"><Bars isCompact parts={views.types} /></div></Panel>
        <Panel {...interactions} className="lg:col-span-4"><Split parts={interactions.parts} /><div className="mt-6"><Bars isCompact parts={interactions.types} /></div></Panel>
        <Panel title={top.title} note={top.note} className="lg:col-span-4">
          <div className="grid grid-cols-2 gap-6 xl:gap-8">
            {top.lists.map(({ name, rows }) => (
              <table key={name} className="w-full text-left">
                <caption className="pb-2 text-left text-[1.05rem] font-extrabold tracking-[-0.02em]">{name}</caption>
                <thead className="sr-only"><tr><th>Ngày đăng</th><th>Số lượt</th></tr></thead>
                <tbody>{rows.map(({ date, value }) => <tr key={date} className="border-t-2 border-kol-ink/10"><td className="py-2.5 text-[1rem] text-kol-ink/80">{date}</td><td className="py-2.5 text-right text-[1.1rem] font-extrabold tabular-nums">{value}</td></tr>)}</tbody>
              </table>
            ))}
          </div>
        </Panel>
        <Panel {...hours} className="lg:col-span-8"><Columns parts={hours.parts} strong={hours.strong} unit="" className="min-h-52" /></Panel>
        <Panel {...profile} className="lg:col-span-4"><Split parts={profile.parts} unit="" /></Panel>
      </Account>
      <Account icon={Facebook} platform="Facebook" {...facebook} className="mt-16 lg:mt-24">
        <Panel {...facebook.views} className="lg:col-span-4"><Split parts={facebook.views.parts} /></Panel>
        <Panel {...facebook.types} className="lg:col-span-4"><Bars parts={facebook.types.parts} /></Panel>
        <Reveal className={`${CARD} justify-between gap-6 bg-kol-blue text-white lg:col-span-4`}>
          <p className="text-balance text-[1.7rem] font-extrabold leading-[1.06] tracking-[-0.035em] xl:text-[2.1rem]">Trên cả hai kênh, hơn 93% lượt xem đến từ Reels.</p>
          <Art name="tripod" className="ml-auto !h-44 !w-auto lg:!h-40" />
        </Reveal>
      </Account>
    </Sheet>
  );
}
