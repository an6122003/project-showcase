/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TechStackSection } from './components/TechStackSection';
import { AboutSection } from './components/AboutSection';
import { AwardsSection } from './components/AwardsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TestimonialSection } from './components/TestimonialSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContentSection } from './components/ContentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PresentationSlide } from './components/PresentationSlide';
import { PortfolioFocus } from './components/portfolioFocus';

// Loaded on /kol only, so their font and animation code stay off the portfolio.
const KolLandingPage = lazy(() => import('./components/KolLandingPage').then(module => ({ default: module.KolLandingPage })));
const KolPostPage = lazy(() => import('./components/kol/blog/PostPage').then(module => ({ default: module.PostPage })));

export default function App() {
  const redirectedPath = new URLSearchParams(window.location.search).get('redirect');
  if (redirectedPath) {
    window.history.replaceState(null, '', redirectedPath);
  }

  const [showTopBtn, setShowTopBtn] = useState(false);
  const [isSlideView, setIsSlideView] = useState(window.location.hash === '#slide');
  const [activeFocus, setActiveFocus] = useState<PortfolioFocus>('product');
  const normalizedPath = window.location.pathname.replace(/\/+$/, '');
  const isKolView = normalizedPath === '/kol';
  const kolPost = normalizedPath.match(/^\/kol\/series\/([^/]+)$/)?.[1];
  const isPortfolio = !isKolView && !kolPost;

  useEffect(() => {
    if (!isPortfolio) return;
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    const handleHashChange = () => {
      setIsSlideView(window.location.hash === '#slide');
    };
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isPortfolio]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (isSlideView) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        {/* Scale container to fit most screens but keep 16:9 ratio of the 1280x720 slide */}
        <div style={{ transform: 'scale(min(1, max(0.5, calc(min(100vw/1280, 100vh/720)))))', transformOrigin: 'center center' }}>
          <PresentationSlide />
        </div>
      </div>
    );
  }

  if (isKolView) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-kol-blue" />}>
        <KolLandingPage />
      </Suspense>
    );
  }

  if (kolPost) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <KolPostPage slug={kolPost} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen font-sans bg-brand-bg text-brand-text relative">
      <Navbar />
      <HeroSection onShowProductWork={() => setActiveFocus('product')} />
      <TechStackSection />
      <AboutSection activeFocus={activeFocus} onFocusChange={setActiveFocus} />
      <ProjectsSection activeFocus={activeFocus} onFocusChange={setActiveFocus} />
      <AwardsSection />
      <TestimonialSection />
      <ArticlesSection />
      <ContentSection />
      <ContactSection />
      <Footer />

      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3 bg-white text-brand-subtext border-2 border-brand-border rounded shadow-[4px_4px_0_0_#EAEAEA] hover:text-black hover:border-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#EAEAEA] transition-all z-50 ${showTopBtn ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} strokeWidth={3} />
      </button>
    </div>
  );
}
