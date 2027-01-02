import React, { useId } from 'react';
import { motion } from 'motion/react';
import { focuses, type Focus } from './data';

/** Product, business or engineering. It picks what the experience and the projects show, in both places at once. */
export function FocusSwitch({ focus, onChange, className = 'bg-white' }: { focus: Focus; onChange: (focus: Focus) => void; className?: string }) {
  const name = useId();
  return (
    <div role="group" aria-label="Show work by focus" className={`inline-flex rounded-full p-1.5 max-sm:w-full ${className}`}>
      {focuses.map(({ id, label }) => {
        const isOn = id === focus;
        return (
          <button key={id} type="button" aria-pressed={isOn} onClick={() => onChange(id)} className={`relative flex h-12 items-center justify-center rounded-full px-4.5 text-[1rem] font-extrabold tracking-[-0.015em] outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink max-sm:flex-1 max-sm:px-2 ${isOn ? 'text-white' : 'text-kol-ink/75 hover:text-kol-ink'}`}>
            {isOn && <motion.span layoutId={name} aria-hidden="true" className="absolute inset-0 rounded-full bg-kol-blue" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span className="relative">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
