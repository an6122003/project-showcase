import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Contact } from '../kol/Contact';
import { Cutout } from '../kol/Cutout';
import { kolProfile } from '../kol/data';
import { Frame, navAction, SocialLinks, TopBar } from '../kol/Frame';
import { EASE_OUT, useHasScrolled } from '../kol/motion';
import { PhoneMenu } from '../kol/PhoneMenu';
import { useAddressPart, useReading } from '../kol/tools';
import { MetaPart, TikTokPart, YouTubePart } from './Audience';
import { Angles, Numbers, Reasons, Videos } from './Content';
import { contact, hero, mail } from './data';
import { Hero } from './Hero';
import { Forms, Steps } from './Working';

const LINKS = [
  { id: 'content', label: 'Nội dung', href: '#content' },
  { id: 'audience', label: 'Khán giả', href: '#audience' },
  { id: 'packages', label: 'Hợp tác', href: '#packages' },
];
const IDS = LINKS.map(({ id }) => id);

/** Phones: the way to write to An stays at hand, until the contact part is on screen. */
function BriefBar() {
  const hasScrolled = useHasScrolled();
  const [isAtContact, setIsAtContact] = useState(false);
  useEffect(() => {
    const part = document.getElementById('contact');
    if (!part) return;
    const watch = new IntersectionObserver(([entry]) => setIsAtContact(entry.isIntersecting), { rootMargin: '0px 0px -25% 0px' });
    watch.observe(part);
    return () => watch.disconnect();
  }, []);
  const isShown = hasScrolled && !isAtContact;
  return (
    <motion.div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:hidden" initial={{ y: 130 }} animate={{ y: isShown ? 0 : 130 }} transition={{ duration: 0.6, ease: EASE_OUT }} inert={!isShown}>
      <a href={mail()} className="pointer-events-auto mx-auto flex h-15 max-w-[26rem] items-center justify-center gap-2.5 rounded-full bg-kol-blue text-[1.1rem] font-extrabold text-white shadow-[0_14px_36px_-10px_rgba(14,27,77,0.6)] outline-none ring-[5px] ring-white focus-visible:ring-4 focus-visible:ring-kol-ink">
        Gửi brief cho An
        <ArrowRight aria-hidden="true" className="size-5" strokeWidth={2.6} />
      </a>
    </motion.div>
  );
}

/** What a brand needs to decide whether to work with An. */
export function Proposal() {
  useAddressPart();
  const active = LINKS[useReading(IDS)]?.id ?? 'top';
  const bar = { name: kolProfile.name, home: '#top', active };
  return (
    <Frame>
      <TopBar
        {...bar}
        links={LINKS}
        tools={<a href={mail()} className={navAction}>Gửi brief</a>}
        phone={<PhoneMenu {...bar} close="Đóng" links={[...LINKS, { id: 'contact', label: 'Liên hệ', href: '#contact' }]}><SocialLinks tone="bg-white/15 hover:bg-white/30" /></PhoneMenu>}
      />
      <Hero />
      <main className="relative z-10">
        <Numbers />
        <Videos />
        <Angles />
        <Reasons />
        <YouTubePart />
        <TikTokPart />
        <MetaPart />
        <Forms />
        <Steps />
        <Contact
          id="contact" title={contact.title} text={contact.text} subject="Booking collaboration với An À Ha" hasBar={false}
          picture={
            // He stands on the line above the footer, which the margins below reach down to.
            <motion.div className="relative mx-auto h-[21rem] w-fit max-lg:order-last max-lg:-mb-14 max-lg:mt-10 lg:col-start-2 lg:row-span-4 lg:-mb-24 lg:h-[38rem] lg:self-end" initial={{ y: 90, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE_OUT }}>
              <Cutout name="thumbs" alt="An À Ha mỉm cười và giơ hai ngón tay cái" className="h-full w-auto max-w-none" />
            </motion.div>
          }
          line={<>{hero.role}, {contact.place}<br />© 2027 An À Ha. Tech dễ hiểu, quyết định dễ hơn.</>}
        />
      </main>
      <BriefBar />
    </Frame>
  );
}
