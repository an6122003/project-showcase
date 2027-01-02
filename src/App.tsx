/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense, useEffect, useState } from 'react';
import { HomePage } from './components/home/HomePage';

// Each loads only on its own address, so their code stays off the home page.
const KolLandingPage = lazy(() => import('./components/KolLandingPage').then(module => ({ default: module.KolLandingPage })));
const KolPostPage = lazy(() => import('./components/kol/blog/PostPage').then(module => ({ default: module.PostPage })));
const Proposal = lazy(() => import('./components/proposal/Proposal').then(module => ({ default: module.Proposal })));
const PresentationSlide = lazy(() => import('./components/PresentationSlide').then(module => ({ default: module.PresentationSlide })));

export default function App() {
  const redirectedPath = new URLSearchParams(window.location.search).get('redirect');
  if (redirectedPath) {
    window.history.replaceState(null, '', redirectedPath);
  }

  const [isSlideView, setIsSlideView] = useState(window.location.hash === '#slide');
  const normalizedPath = window.location.pathname.replace(/\/+$/, '');
  const kolPost = normalizedPath.match(/^\/kol\/series\/([^/]+)$/)?.[1];

  useEffect(() => {
    const handleHashChange = () => setIsSlideView(window.location.hash === '#slide');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (isSlideView) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        {/* Scale container to fit most screens but keep 16:9 ratio of the 1280x720 slide */}
        <div style={{ transform: 'scale(min(1, max(0.5, calc(min(100vw/1280, 100vh/720)))))', transformOrigin: 'center center' }}>
          <Suspense><PresentationSlide /></Suspense>
        </div>
      </div>
    );
  }

  if (normalizedPath === '/kol') {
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

  if (normalizedPath === '/proposal') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-kol-blue" />}>
        <Proposal />
      </Suspense>
    );
  }

  return <HomePage />;
}
