import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { motion } from 'motion/react';

// Small helpers that every page uses, also the ones that don't load the blog.

export function goTo(id: string, isInstant = window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.getElementById(id)?.scrollIntoView({ behavior: isInstant ? 'instant' : 'smooth', block: 'start' });
}

/** What the address names after its #. */
export const partInAddress = () => decodeURIComponent(window.location.hash.slice(1));

/** Opens the page at the part that the address names. The browser looked for it before the page was drawn. */
export function useAddressPart(show: (id: string) => void = id => goTo(id, true)) {
  useEffect(() => {
    // After this effect: React can't draw anything more while it runs.
    const timer = window.setTimeout(() => show(partInAddress()));
    return () => window.clearTimeout(timer);
  }, []);
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Browsers inside Instagram and TikTok can block the clipboard API.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

export function CopyButton({ text, label = 'Chép prompt', done = 'Đã chép', className = 'bg-kol-blue text-white hover:bg-kol-blue-deep' }: { text: string; label?: string; done?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await copyText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.95rem] font-bold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink ${copied ? 'bg-kol-ink text-white' : className}`}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">{copied ? done : label}</span>
    </motion.button>
  );
}

/** Which section is being read (-1 before the first). */
export function useReading(ids: string[]) {
  const [active, setActive] = useState(-1);
  const key = ids.join('|');
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const tops = key.split('|').map(id => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity);
      setActive(tops.filter(top => top <= line).length - 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key]);
  return active;
}
