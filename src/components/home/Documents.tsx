import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { resolveAsset } from '../kol/data';
import { EASE_OUT, WIPE_CLOSED, WIPE_OPEN } from '../kol/motion';
import { openPanel } from '../kol/openPanel';

// Reading PDFs takes a large library, so it loads with the first document.
const DocumentViewer = lazy(() => import('./DocumentViewer'));

type Paper = { path: string; name?: string; saveAs: string };
/** What to read: the files themselves, or a folder in public/projects whose manifest.json lists them. */
export type Papers = { title: string; files?: Paper[]; folder?: string };

async function filesOf({ files, folder }: Papers): Promise<Paper[]> {
  if (files) return files;
  const manifest: { files: string[]; names?: string[] } = await (await fetch(resolveAsset(`/projects/${folder}/manifest.json`))).json();
  return manifest.files.map((file, index) => ({
    path: `/projects/${folder}/${file}`,
    name: manifest.names?.[index] ?? `Document ${index + 1}`,
    saveAs: file.split('/').pop()!.replace(/(\.pdf)?\.bin$/, '.pdf'),
  }));
}

/** The CV and the case studies open over the page. */
export function Documents({ papers, onClose }: { papers: Papers | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  // Stays while the panel wipes away.
  const [title, setTitle] = useState('');
  const [files, setFiles] = useState<Paper[] | null>(null);
  const [at, setAt] = useState(0);
  const isOpen = papers !== null;

  useEffect(() => {
    if (!papers) {
      dialog.current?.close();
      return;
    }
    let isGone = false;
    setTitle(papers.title);
    setFiles(papers.files ?? null);
    setAt(0);
    openPanel(dialog.current);
    filesOf(papers).catch(() => []).then(found => !isGone && setFiles(found));
    return () => {
      isGone = true;
    };
  }, [papers]);

  const file = files?.[at];
  const opening = <p role="status" className="m-auto text-[1.1rem] font-bold">Opening…</p>;
  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      className="kol-panel fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-kol-ink"
    >
      <motion.div className="flex size-full flex-col bg-kol-blue" initial={false} animate={{ clipPath: isOpen || reduced ? WIPE_OPEN : WIPE_CLOSED }} transition={{ duration: isOpen ? 0.6 : 0.35, ease: EASE_OUT }}>
        <div className="flex shrink-0 items-center gap-x-6 gap-y-3 px-4 py-3 text-white max-lg:flex-wrap lg:px-8 lg:py-4">
          <p className="min-w-0 flex-1 text-[1.15rem] font-extrabold leading-tight tracking-[-0.025em] max-lg:line-clamp-2 lg:truncate lg:text-[1.5rem]">{title}</p>
          {files && files.length > 1 && (
            <div role="group" aria-label="Documents" className="flex rounded-full bg-white/15 p-1 max-lg:order-last max-lg:w-full">
              {files.map(({ path, name }, index) => (
                <button key={path} type="button" aria-pressed={index === at} onClick={() => setAt(index)} className={`h-11 rounded-full px-5 text-[1rem] font-extrabold outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-butter max-lg:flex-1 max-lg:px-3 ${index === at ? 'bg-white text-kol-ink' : 'hover:bg-white/15'}`}>{name}</button>
              ))}
            </div>
          )}
          <button type="button" onClick={onClose} aria-label="Close" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-kol-ink outline-none transition-transform duration-300 hover:rotate-90 focus-visible:ring-4 focus-visible:ring-kol-butter">
            <X className="size-6" strokeWidth={2.8} />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[2rem] bg-kol-mist lg:rounded-t-[3rem]">
          {files?.length === 0 && <p role="status" className="m-auto max-w-[20rem] text-center text-[1.1rem] font-bold">These files didn't load. Check your connection and open them again.</p>}
          {!files && opening}
          {file && <Suspense fallback={opening}><DocumentViewer key={file.path} {...file} /></Suspense>}
        </div>
      </motion.div>
    </dialog>
  );
}
