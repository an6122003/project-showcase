import React from 'react';
import { Art, type ArtName } from './Art';
import { SlantPanels } from './SlantPanels';
import { useWide } from './useWide';

const title = 'block text-balance text-[1.85rem] max-[350px]:text-[1.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] lg:text-[1.65rem] xl:text-[2.15rem]';

/**
 * Slanted panels with a name and an object each. `children` is what the open panel tells.
 * The object is large in the corner of the open panel, and waits at the foot of a closed one.
 */
export function ArtPanels<T extends { name: string; tone: string; art: ArtName }>({ items, children, className }: { items: T[]; children: (item: T) => React.ReactNode; className?: string }) {
  const isWide = useWide();
  // Four panels are narrower than three.
  const isMany = items.length > 3;
  return (
    <SlantPanels items={items} className={className}>
      {(item, { index, isActive, shown }) => (
        <>
          <div className={`relative z-10 lg:absolute lg:bottom-9 lg:top-9 lg:flex lg:flex-col ${index ? 'lg:left-9 xl:left-11' : 'lg:left-6 xl:left-8'}`}>
            <h3 className="max-lg:min-h-28 max-lg:max-w-[min(12.5rem,calc(100%-7rem))]">
              {isWide ? <button type="button" aria-expanded={isActive} className={`${title} rounded-lg text-left outline-none focus-visible:ring-4 focus-visible:ring-kol-blue ${isMany ? 'w-[7rem] !text-[1.2rem] xl:w-[11rem] xl:!text-[1.9rem]' : 'w-[10.5rem] xl:w-[13.5rem]'}`}>{item.name}</button> : <span className={title}>{item.name}</span>}
            </h3>
            <div className={`mt-4 lg:mt-auto ${isMany ? 'lg:w-[19rem] xl:w-[25rem]' : 'lg:w-[24rem] xl:w-[27rem]'} ${index ? 'lg:ml-[calc(var(--slant)-1.5rem)]' : ''} ${shown}`}>{children(item)}</div>
          </div>
          <Art name={item.art} className={`pointer-events-none absolute right-4 top-4 !h-28 !w-auto max-[350px]:!h-20 lg:top-auto lg:origin-bottom lg:transition-[height,right,bottom,rotate] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? `lg:right-[calc(var(--slant)+0.5rem)] ${isMany ? 'lg:bottom-[60%] lg:!h-[11rem]' : 'lg:bottom-[46%] lg:!h-[13.5rem]'}` : `lg:bottom-8 lg:-rotate-6 lg:!h-[9.5rem] ${isMany ? 'lg:right-[calc(50%-5.5rem)]' : 'lg:right-[calc(50%-6rem)]'}`}`} />
        </>
      )}
    </SlantPanels>
  );
}
