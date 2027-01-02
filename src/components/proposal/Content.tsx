import React, { useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { channelsReadOn } from '../channels';
import { Art, FloatingArt } from '../kol/Art';
import { ChannelBars, ChannelColumns } from '../kol/Channels';
import { Cutout } from '../kol/Cutout';
import { resolveAsset } from '../kol/data';
import { Sheet } from '../kol/Frame';
import { ACCENT_CLIP, AccentSwap, CountUp, EASE_OUT, Reveal, StretchHeading } from '../kol/motion';
import { useWide } from '../kol/useWide';
import { angles, numbers, partners, reasons, updated, videos } from './data';

const lead = 'max-w-[36rem] text-pretty text-[1.12rem] leading-relaxed lg:text-[1.2rem]';

/** The totals, and who An has worked with. */
export function Numbers() {
  return (
    <Sheet id="so-lieu">
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="lg:flex lg:flex-col">
          <StretchHeading lines={['Điểm nổi bật', 'đa nền tảng']} className="lg:!text-[3.1rem]" />
          <p className={`mt-4 text-kol-ink/85 ${lead}`}>{numbers.growth}</p>
          <dl className="mt-10 space-y-8 lg:mt-auto lg:space-y-9 lg:pt-14">
            {numbers.views.map(({ value, label, note }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-3 text-[1.25rem] font-extrabold leading-tight tracking-[-0.025em] lg:text-[1.4rem]">{label}<span className="block text-[1.02rem] font-medium tracking-normal text-kol-ink/75">{note}</span></dt>
                <dd className="text-[20cqw] font-black leading-[0.82] tracking-[-0.055em] text-kol-blue [font-stretch:84%] lg:text-[min(9cqw,7.8rem)]"><CountUp value={value} /></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:self-end">
          <ChannelColumns />
          <ChannelBars className="mt-14 lg:hidden" />
          <p className="mt-6 text-[0.98rem] text-kol-ink/75 lg:text-right">Người theo dõi từng kênh, cập nhật <time dateTime={channelsReadOn}>{updated}</time></p>
        </div>
      </div>

      <div className="mt-16 lg:mt-28">
        <h3 className="text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] lg:text-[1.9rem]">Đã hợp tác cùng những thương hiệu tin An</h3>
        <ul className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-5 lg:mt-8 lg:gap-4">
          {partners.map(({ name, logo, size, isSymbol }, index) => (
            <li key={name} className="max-md:first:col-span-2">
              <Reveal delay={index * 0.06} className="flex h-24 items-center justify-center gap-3 rounded-[1.5rem] bg-kol-mist px-4 lg:h-32 lg:rounded-[1.75rem]">
                <img src={resolveAsset(logo)} alt={isSymbol ? '' : name} loading="lazy" className={`h-auto max-w-full ${size}`} />
                {isSymbol && <span className="whitespace-nowrap text-[1.25rem] font-extrabold tracking-[-0.03em]">{name}</span>}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}

/** Six videos as the phone screens they are. An stands behind them. */
export function Videos() {
  return (
    <Sheet tone="bg-kol-pink" label="Video của An">
      <div className="relative [--column:calc((100cqw-5rem)/6)]">
        <div className="relative z-10 max-lg:max-w-[30rem] lg:max-w-[min(46rem,58cqw)]">
          <h2 className="text-balance text-[clamp(2.3rem,11cqw,4rem)] font-black leading-[0.98] tracking-[-0.045em] [font-stretch:104%] lg:text-[min(5.1cqw,4.3rem)]">Một chủ đề khó vẫn có thể cuốn từ giây đầu.</h2>
          <p className={`mt-5 ${lead}`}>Tin mới, benchmark hay một workflow AI, mỗi video đều bắt đầu bằng câu hỏi đủ gần để người xem muốn dừng lại.</p>
          <a href="https://www.youtube.com/@anndaynee" target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex min-h-14 items-center gap-2 rounded-full bg-white px-7 text-[1.05rem] font-extrabold outline-none transition-colors duration-300 hover:text-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-blue">
            Xem kênh YouTube
            <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2.6} />
          </a>
        </div>
        {/* As wide at the foot as the fifth video, which hides where the photo ends. */}
        <motion.div className="absolute -bottom-[calc(3.5rem+var(--column)*0.5)] left-[calc(var(--column)*3.92+4rem)] hidden h-[calc(var(--column)*2.5)] lg:block" initial={{ y: 120, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE_OUT }}>
          <Cutout name="peace" alt="An À Ha tạo dáng vui vẻ với hai ngón tay hình chữ V" className="h-full w-auto max-w-none" />
        </motion.div>
      </div>
      <ul className="relative -mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:mt-14 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {videos.map(({ title, about, cover, id }, index) => (
          <motion.li
            key={id}
            className={`w-[14.5rem] shrink-0 snap-start lg:w-auto ${index % 2 ? 'lg:mt-10' : ''}`}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.9, delay: index * 0.07, ease: EASE_OUT }}
          >
            <a href={`https://www.youtube.com/shorts/${id}`} target="_blank" rel="noopener noreferrer" className="group block rounded-[1.75rem] outline-none focus-visible:ring-4 focus-visible:ring-kol-blue">
              <span className="relative block aspect-[9/16] overflow-hidden rounded-[1.75rem] bg-kol-ink transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                <img src={resolveAsset(`/proposal/reels/${cover}.webp`)} alt="" width={560} height={996} loading="lazy" className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                <span aria-hidden="true" className="absolute bottom-3 right-3 flex size-12 items-center justify-center rounded-full bg-white text-kol-blue transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"><Play className="ml-0.5 size-5" fill="currentColor" /></span>
              </span>
              <span className="mt-4 block text-balance text-[1.15rem] font-extrabold leading-[1.15] tracking-[-0.025em]">{title}</span>
              <span className="mt-1 block text-[1rem] text-kol-ink/80">{about}</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </Sheet>
  );
}

/** Every question opens the kind of content behind it. Phones show them all, one card under another. */
export function Angles() {
  const isWide = useWide();
  const [at, setAt] = useState(0);
  const now = angles[at];
  return (
    <Sheet id="content">
      <div className="lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
        <h2 className="text-balance text-[clamp(2.3rem,11cqw,4rem)] font-black leading-[0.98] tracking-[-0.045em] [font-stretch:104%] lg:text-[min(5.1cqw,4.3rem)]">Nội dung của An bắt đầu từ một câu hỏi thật.</h2>
        <p className={`mt-5 text-kol-ink/85 lg:mt-0 ${lead}`}>Không chỉ nói “công nghệ này rất hay”. Mỗi chủ đề đều có một vấn đề, một bài test hoặc một góc nhìn đủ rõ để người xem muốn biết câu trả lời.</p>
      </div>
      {isWide ? (
        <div className="mt-16 grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-16">
          <ul>
            {angles.map(({ question, name }, index) => {
              const isOn = index === at;
              return (
                <li key={name} className="border-t-2 border-kol-ink/10 last:border-b-2">
                  <button type="button" aria-pressed={isOn} aria-controls="angle" onPointerMove={event => event.pointerType === 'mouse' && setAt(index)} onFocus={() => setAt(index)} onClick={() => setAt(index)} className={`flex min-h-[6.6rem] w-full items-center gap-5 rounded-2xl py-5 text-left text-[clamp(1.5rem,2.5cqw,2.1rem)] font-extrabold leading-[1.1] tracking-[-0.035em] outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-blue ${isOn ? 'text-kol-ink' : 'text-kol-ink/45'}`}>
                    <span aria-hidden="true" className={`h-7 shrink-0 bg-kol-blue transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOn ? 'w-10' : 'w-0 -mr-5'}`} style={{ clipPath: ACCENT_CLIP }} />
                    <span className="text-balance">{question}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div id="angle" aria-live="polite" className="relative">
            <AccentSwap id={now.name} className="sticky top-28 h-full max-h-[36rem] min-h-[32rem] rounded-[2.5rem]">
              <span className={`flex size-full flex-col justify-end p-9 ${now.tone}`}>
                <FloatingArt name={now.art} depth={0.5} turn={4} className="absolute right-8 top-8 w-[15rem]" />
                <span className="text-balance text-[2.5rem] font-black leading-[0.98] tracking-[-0.045em]">{now.name}</span>
                <span className="mt-4 max-w-[27rem] text-pretty text-[1.15rem] leading-relaxed">{now.text}</span>
              </span>
            </AccentSwap>
          </div>
        </div>
      ) : (
        <ul className="mt-9 grid gap-3.5 md:grid-cols-2">
          {angles.map(({ question, name, text, art, tone }) => (
            <li key={name} className="md:last:col-span-2">
              <Reveal className={`relative h-full rounded-[2rem] p-6 ${tone}`}>
                <p className="min-h-28 max-w-[calc(100%-6.5rem)] text-pretty text-[1.35rem] font-extrabold leading-[1.1] tracking-[-0.03em]">{question}</p>
                <Art name={art} className="absolute right-4 top-4 !h-26 w-26 object-contain" />
                <h3 className="mt-5 text-[1.1rem] font-extrabold tracking-[-0.02em] text-kol-blue-deep">{name}</h3>
                <p className="mt-1.5 text-pretty text-[1.08rem] leading-relaxed">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </Sheet>
  );
}

/** An, with two promises on each side. */
export function Reasons() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  return (
    <Sheet tone="bg-kol-blue text-white" className="overflow-hidden !pb-9 lg:!pb-12" label="Vì sao chọn An">
      <div className="text-center">
        <h2 className="mx-auto max-w-[62rem] text-balance text-[clamp(2.1rem,10cqw,3.6rem)] font-black leading-[1] tracking-[-0.045em] [font-stretch:104%] max-lg:text-left lg:text-[min(4.6cqw,3.9rem)]">Nội dung thuyết phục người xem, quy trình giúp thương hiệu an tâm.</h2>
        <p className={`mt-5 max-lg:text-left lg:mx-auto lg:max-w-[46rem] ${lead}`}>An kết hợp góc nhìn của một creator với cách làm việc rõ ràng: hiểu sản phẩm, xây dựng câu chuyện phù hợp và giữ trải nghiệm của khán giả tự nhiên.</p>
      </div>
      <div ref={ref} className="relative mt-10 lg:mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_min(36cqw,31rem)_minmax(0,1fr)] lg:gap-x-10">
        <motion.div className="pointer-events-none relative mx-auto -mb-24 h-[25rem] w-fit lg:order-2 lg:row-span-2 lg:mb-0 lg:h-[41rem]" initial={{ y: 130, opacity: 0 }} animate={inView ? { y: 0, opacity: 1 } : undefined} transition={{ duration: 1.1, ease: EASE_OUT }}>
          <Cutout name="confident" alt="An À Ha đứng tự tin, hai tay khoanh trước ngực" className="h-full w-auto max-w-none lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2" />
        </motion.div>
        <ul className="relative grid gap-3 md:grid-cols-2 lg:contents">
          {reasons.map(({ name, text }, index) => (
            <motion.li
              key={name}
              className={`rounded-[1.75rem] bg-white p-6 text-kol-ink lg:self-center lg:p-7 ${['lg:order-1 lg:-rotate-2', 'lg:order-3 lg:rotate-2', 'lg:order-4 lg:rotate-1', 'lg:order-5 lg:-rotate-1'][index]} ${index > 1 ? 'lg:mb-20' : ''}`}
              initial={{ opacity: 0, x: 0, y: 50 }}
              animate={inView ? { opacity: 1, x: 0, y: 0 } : undefined}
              transition={{ duration: 0.9, delay: 0.2 + index * 0.1, ease: EASE_OUT }}
            >
              <h3 className="text-balance text-[1.45rem] font-extrabold leading-[1.06] tracking-[-0.03em] lg:text-[1.65rem]">{name}</h3>
              <p className="mt-2.5 text-pretty text-[1.06rem] leading-relaxed">{text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
