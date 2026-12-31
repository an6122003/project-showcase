import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PostPage } from './components/kol/blog/PostPage';
import { KolLandingPage } from './components/KolLandingPage';
import './index.css';

// On the live site the KOL pages start here, so they don't load the portfolio. App.tsx still knows them, for the dev
// server and for addresses that have no page of their own.
const slug = window.location.pathname.match(/^\/kol\/series\/([^/]+)/)?.[1];

createRoot(document.getElementById('root')!).render(
  <StrictMode>{slug ? <PostPage slug={slug} /> : <KolLandingPage />}</StrictMode>,
);
