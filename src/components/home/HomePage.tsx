import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Github, Linkedin } from 'lucide-react';
import { Contact } from '../kol/Contact';
import { Frame, navAction, navLink, SocialLinks, TopBar } from '../kol/Frame';
import { PhoneMenu } from '../kol/PhoneMenu';
import { goTo, partInAddress, useAddressPart, useReading } from '../kol/tools';
import { About } from './About';
import { contact, links, person, projects, type Focus } from './data';
import { Documents, type Papers } from './Documents';
import { Experience } from './Experience';
import { Hero } from './Hero';
import { Principles } from './Principles';
import { Projects } from './Projects';
import { Social } from './Social';

const PARTS = ['About', 'Experience', 'Projects', 'Principles', 'Social', 'Contact'].map(label => ({ id: label.toLowerCase(), label, href: `#${label.toLowerCase()}` }));
const IDS = PARTS.map(({ id }) => id);
const projectAt = (id: string) => projects.find(({ slug }) => slug === id);

const CV: Papers = { title: 'CV, An Nguyen Quoc', files: [{ path: '/projects/cv/CV_PM_1Page_v3.bin', saveAs: 'CV_PM_Nguyen_Quoc_An.pdf' }] };

export function HomePage() {
  const [focus, setFocus] = useState<Focus>('product');
  const focusNow = useRef(focus);
  focusNow.current = focus;
  // A new number draws the experience and the projects afresh, at their final places.
  const [fresh, setFresh] = useState(0);
  const [papers, setPapers] = useState<Papers | null>(null);
  const active = PARTS[useReading(IDS)]?.id ?? 'top';
  const bar = { name: person.name, home: '#top', active };

  /** Changes what is shown, then goes to a part. A smooth scroll that starts in the same moment as the change stops at once. */
  const changeAndGo = (change: () => void, go: () => void) => {
    flushSync(change);
    window.setTimeout(go);
  };

  /** Goes to a project, or another part. A project that the focus hides has to be there first, without the others still leaving. */
  const showPart = (id: string, isInstant?: boolean) => {
    const project = projectAt(id);
    if (!project || project.focuses.includes(focusNow.current)) return goTo(id, isInstant);
    changeAndGo(() => {
      setFocus(project.focuses[0]);
      setFresh(count => count + 1);
    }, () => goTo(id, isInstant));
  };
  useAddressPart(id => showPart(id, true));
  useEffect(() => {
    // The browser goes to the other parts on its own.
    const follow = () => projectAt(partInAddress()) && showPart(partInAddress());
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  /** From inside a part: a change of focus shortens the page, so go back to where the part starts. */
  const changeFocus = (part: string) => (next: Focus) => changeAndGo(() => setFocus(next), () => {
    if ((document.getElementById(part)?.getBoundingClientRect().top ?? 0) < -200) goTo(part);
  });

  const icon = `${navLink} !px-3 text-kol-ink/75 hover:text-kol-ink`;
  return (
    <Frame lang="en">
      <TopBar
        {...bar}
        links={PARTS.slice(0, -1)}
        tools={
          <>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${icon} ml-1`}><Linkedin className="size-5" strokeWidth={2.4} /></a>
            <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={icon}><Github className="size-5" strokeWidth={2.4} /></a>
            <a href="#contact" className={navAction}>Contact</a>
          </>
        }
        phone={<PhoneMenu {...bar} links={PARTS}><SocialLinks links={links} tone="bg-white/15 hover:bg-white/30" /></PhoneMenu>}
      />
      <Hero onOpenCv={() => setPapers(CV)} onShowProducts={() => setFocus('product')} />
      <main className="relative z-10">
        <About />
        <Experience key={`experience-${fresh}`} focus={focus} onFocus={changeFocus('experience')} />
        <Projects key={`projects-${fresh}`} focus={focus} onFocus={changeFocus('projects')} onOpen={project => setPapers({ title: `${project.name}: ${project.title}`, folder: project.slug })} />
        <Principles onShowProject={showPart} />
        <Social />
        <Contact
          id="contact" title={contact.title} text={contact.text} art="envelope"
          copy={['Copy email', 'Copied']} more={[{ label: 'Message me on LinkedIn', href: person.linkedin }]}
          name={person.name} line={`© ${new Date().getFullYear()} ${person.fullName}`} links={links} hasBar={false}
        />
      </main>
      <Documents papers={papers} onClose={() => setPapers(null)} />
    </Frame>
  );
}
