import React, { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { navShadow } from './Frame';
import { EASE_OUT, WIPE_CLOSED, WIPE_OPEN } from './motion';
import { openPanel } from './openPanel';

/** Small screens: the name, and a button that opens every part of the page as large links. Goes in the `phone` slot of TopBar. */
export function PhoneMenu({ name, home, links, active, label = 'Menu', close = 'Close', children }: {
  name: string;
  home: string;
  links: Array<{ id: string; label: string; href: string; isOut?: boolean }>;
  active?: string;
  label?: string;
  close?: string;
  /** Below the links. */
  children?: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const reduced = useReducedMotion();
  const hide = () => {
    dialog.current?.close();
    setIsOpen(false);
  };
  const title = 'text-[1.15rem] font-black tracking-[-0.045em] [font-stretch:112%]';
  return (
    <div className="contents lg:hidden">
      <a href={home} className={`pointer-events-auto flex h-12 items-center rounded-full bg-white px-5 outline-none focus-visible:ring-4 focus-visible:ring-kol-ink ${title} ${navShadow}`}>{name}</a>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setIsOpen(true);
          openPanel(dialog.current);
        }}
        className={`pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-white pl-4 pr-5 text-[1.02rem] font-extrabold outline-none focus-visible:ring-4 focus-visible:ring-kol-ink ${navShadow}`}
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={2.8} />
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        onCancel={event => {
          event.preventDefault();
          hide();
        }}
        className="kol-panel pointer-events-auto fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-white"
      >
        <motion.div
          className="flex size-full flex-col overflow-y-auto bg-kol-blue px-5 pb-8 pt-4 [container-type:inline-size]"
          initial={false}
          animate={{ clipPath: isOpen || reduced ? WIPE_OPEN : WIPE_CLOSED }}
          transition={{ duration: isOpen ? 0.6 : 0.35, ease: EASE_OUT }}
        >
          <div className="flex h-12 shrink-0 items-center justify-between">
            <p className={title}>{name}</p>
            <button type="button" onClick={hide} aria-label={close} className="flex size-12 items-center justify-center rounded-full bg-white text-kol-ink outline-none focus-visible:ring-4 focus-visible:ring-kol-butter">
              <X className="size-6" strokeWidth={2.8} />
            </button>
          </div>
          <ul className="my-auto py-8">
            {links.map(({ id, label: text, href, isOut }, index) => (
              <motion.li key={id} initial={false} animate={isOpen || reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }} transition={{ duration: 0.6, delay: isOpen ? 0.12 + index * 0.05 : 0, ease: EASE_OUT }}>
                <a
                  href={href}
                  {...(isOut ? {} : { onClick: hide })}
                  aria-current={active === id || undefined}
                  className={`flex items-center gap-2 rounded-2xl py-[0.12em] text-[clamp(2.5rem,min(13cqw,8.6svh),4.5rem)] font-black leading-[1.02] tracking-[-0.045em] outline-none focus-visible:ring-4 focus-visible:ring-kol-butter ${active === id ? 'text-kol-butter [font-stretch:112%]' : 'text-white'}`}
                >
                  {text}
                  {isOut && <ArrowUpRight aria-hidden="true" className="size-[0.7em]" strokeWidth={3} />}
                </a>
              </motion.li>
            ))}
          </ul>
          {children}
        </motion.div>
      </dialog>
    </div>
  );
}
