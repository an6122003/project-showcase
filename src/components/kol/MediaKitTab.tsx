import React from 'react';
import { channels, totalFollowers } from '../channels';
import { ChannelBars, ChannelColumns } from './Channels';
import { Contact } from './Contact';
import { collaborationPackages, creatorProof, kolProfile } from './data';
import { PAGE } from './Frame';
import { CountUp, LitWords, Reveal, StretchHeading } from './motion';

function Overview() {
  return (
    <header className="overflow-hidden bg-kol-blue pb-20 pt-6 text-white lg:pb-9 lg:pt-32">
      <div className={`${PAGE} lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16`}>
        <div className="lg:self-center lg:pb-16">
          <h1 className="text-xl font-black tracking-[-0.03em] [font-stretch:118%] lg:text-[1.6rem]">{kolProfile.name}</h1>
          <p className="mt-1 max-w-72 text-[0.98rem] font-medium leading-snug lg:mt-2 lg:max-w-[24rem] lg:text-[1.2rem]">{kolProfile.tagline}</p>
          <p className="mt-16 text-[30cqw] font-black leading-[0.8] tracking-[-0.05em] [font-stretch:84%] lg:mt-14 lg:text-[min(14.6cqw,12.4rem)]">
            <CountUp value={totalFollowers} />
          </p>
          <p className="mt-6 text-balance text-2xl font-bold leading-tight tracking-[-0.02em] lg:text-[1.5rem]">Tổng follower trên {channels.length} kênh duy trì</p>
        </div>
        <ChannelColumns />
      </div>
    </header>
  );
}

/** Phones: the channels as a list with bars. */
function Channels() {
  return (
    <section className="relative -mt-9 rounded-t-[2.25rem] bg-white px-5 pb-24 pt-12 [container-type:inline-size] lg:hidden">
      <StretchHeading lines={['Chỉ số', 'từng kênh']} />
      <ChannelBars className="mt-10" />
    </section>
  );
}

function Statement({ item }: { item: (typeof creatorProof)[number] }) {
  return (
    <div className="lg:grid lg:grid-cols-[13rem_minmax(0,6fr)_minmax(0,5fr)] lg:items-baseline lg:gap-12 lg:border-t-2 lg:border-kol-ink/10 lg:py-10">
      <h3 className="text-base font-bold text-kol-blue-deep lg:text-[1.05rem]">{item.label}</h3>
      <LitWords text={item.value} className="mt-2 text-balance text-[clamp(2.2rem,10.2cqw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] lg:mt-0 lg:text-[2.6rem]" />
      <p className="mt-4 max-w-[32rem] text-pretty text-[1.05rem] leading-relaxed text-kol-ink/80 lg:mt-0">{item.detail}</p>
    </div>
  );
}

function Positioning() {
  return (
    <section className="relative -mt-9 rounded-t-[2.25rem] bg-kol-pink pb-28 pt-14 lg:-mt-12 lg:rounded-t-[3rem] lg:bg-white lg:pb-20 lg:pt-20">
      <div className={PAGE}>
        <h2 className="sr-only">Định vị creator</h2>
        <p className="mb-14 max-w-[52rem] text-pretty text-[1.2rem] font-bold leading-snug tracking-[-0.01em] lg:mb-16 lg:text-[1.75rem] lg:font-extrabold lg:leading-[1.3] lg:tracking-[-0.025em]">{kolProfile.bio}</p>
        <div className="space-y-20 lg:space-y-0">
          {creatorProof.map(item => <Statement key={item.label} item={item} />)}
        </div>
      </div>
    </section>
  );
}

function Packages() {
  return (
    <section className="relative -mt-9 rounded-t-[2.25rem] bg-white pb-28 pt-12 lg:mt-0 lg:rounded-none lg:pb-36 lg:pt-10">
      <div className={PAGE}>
        <StretchHeading lines={['Gói hợp tác']} className="lg:!text-[3.25rem]" />
        <div className="mt-8 space-y-3 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-5 lg:space-y-0">
          {collaborationPackages.map((service, index) => (
            <Reveal key={service.name} delay={index * 0.08}>
              <article className={`flex h-full flex-col rounded-[1.75rem] p-6 lg:min-h-[21rem] lg:rounded-[2.1rem] lg:p-8 ${['bg-kol-sky', 'bg-kol-butter', 'bg-kol-mint'][index % 3]}`}>
                <h3 className="text-balance text-2xl font-extrabold leading-[1.08] tracking-[-0.025em] lg:text-[1.9rem]">{service.name}</h3>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-kol-ink/85 lg:mt-4">{service.description}</p>
                <p className="mt-auto pt-5 text-[1.05rem] font-bold text-kol-blue-deep">{service.price}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MediaKitTab() {
  return (
    <main className="relative">
      <Overview />
      <Channels />
      <Positioning />
      <Packages />
      <Contact id="lien-he" title="Liên hệ hợp tác" text="Gửi mình brief hoặc chỉ một ý tưởng cũng được. Mình trả lời qua email." art="tripod" />
    </main>
  );
}
