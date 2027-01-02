import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Proposal } from './components/proposal/Proposal';
import './index.css';

// The proposal has its own start, like the KOL pages. App.tsx still knows it, for the dev server.
createRoot(document.getElementById('root')!).render(<StrictMode><Proposal /></StrictMode>);
