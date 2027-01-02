import React, { useState } from 'react';

/**
 * Phones: one card under another. Wide screens: slanted panels side by side; the one you point at, tap or reach with
 * the keyboard opens and pushes the others aside. A mouse that lies still opens nothing when the page scrolls under it.
 * `shown` goes on everything only the open panel shows.
 */
export function SlantPanels<T extends { name: string; tone: string }>({ items, className = '', children }: {
  items: T[];
  className?: string;
  children: (item: T, panel: { index: number; isActive: boolean; shown: string }) => React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  return (
    <ul className={`mt-9 space-y-3.5 [--slant:4.5rem] lg:mt-14 xl:[--slant:6rem] lg:flex lg:h-[30rem] lg:space-y-0 lg:overflow-hidden lg:rounded-[2.75rem] ${className}`}>
      {items.map((item, index) => {
        const isActive = index === active;
        // Straight on the outside, slanted where two panels meet.
        const left = index ? 'var(--slant)' : '0px';
        const right = index < items.length - 1 ? 'calc(100% - var(--slant))' : '100%';
        const shown = `transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'lg:duration-700 lg:delay-200' : 'lg:invisible lg:translate-y-6 lg:opacity-0 lg:duration-200'}`;
        return (
          <li
            key={item.name}
            onPointerMove={event => event.pointerType === 'mouse' && setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            style={{ '--panel': `polygon(0 0, ${right} 0, 100% 100%, ${left} 100%)`, '--grow': isActive ? 2.4 : 1 } as React.CSSProperties}
            className={`relative text-kol-ink max-lg:overflow-hidden max-lg:rounded-[2rem] max-lg:p-6 lg:min-w-0 lg:[flex:var(--grow)_1_0%] lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:[clip-path:var(--panel)] ${index ? 'lg:-ml-[calc(var(--slant)-0.7rem)]' : ''} ${item.tone}`}
          >
            {children(item, { index, isActive, shown })}
          </li>
        );
      })}
    </ul>
  );
}
