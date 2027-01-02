import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, ExternalLink } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import { fetchPdf } from '../../utils/fetchPdf';

pdfjs.GlobalWorkerOptions.workerSrc = `${import.meta.env.BASE_URL}pdf.worker.min.mjs`;

/** Every file downloads once. react-pdf opens it again whenever it gets a new object, so it always gets this same one. */
const downloads = new Map<string, Promise<Blob>>();
function download(path: string, onProgress: (megabytes: number) => void) {
  if (!downloads.has(path)) {
    const file = fetchPdf(path, bytes => onProgress(bytes / 1e6));
    file.catch(() => downloads.delete(path));
    downloads.set(path, file);
  }
  return downloads.get(path)!;
}

const round = 'flex size-12 shrink-0 items-center justify-center rounded-full outline-none transition-colors duration-300 focus-visible:ring-4 focus-visible:ring-kol-ink';

export default function DocumentViewer({ path, saveAs }: { path: string; saveAs: string }) {
  const area = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState({ width: 0, height: 0 });
  const [file, setFile] = useState<{ blob: Blob; url: string } | null>(null);
  const [megabytes, setMegabytes] = useState(0);
  const [hasFailed, setHasFailed] = useState(false);
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);
  /** The page on screen. It stays until the next one is drawn, so turning a page doesn't flash. */
  const [drawn, setDrawn] = useState(0);
  const [shape, setShape] = useState(0);

  useEffect(() => {
    const measure = () => area.current && setRoom({ width: area.current.clientWidth, height: area.current.clientHeight });
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    let url = '';
    let isGone = false;
    if (hasFailed) return;
    download(path, setMegabytes).then(blob => {
      if (isGone) return;
      url = URL.createObjectURL(blob);
      setFile({ blob, url });
    }, () => !isGone && setHasFailed(true));
    return () => {
      isGone = true;
      // Later than the tab that is opening this address.
      if (url) window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    };
  }, [path, hasFailed]);

  const turn = (by: number) => {
    setPage(at => Math.min(Math.max(at + by, 1), pages || 1));
    area.current?.scrollTo({ top: 0 });
  };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') turn(1);
      if (event.key === 'ArrowLeft') turn(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const gap = room.width < 1024 ? 12 : 28;
  const width = room.width - gap * 2;
  // A slide shows whole. A written page takes a comfortable width and scrolls.
  const size = shape >= 1 ? Math.min(width, (room.height - gap * 2) * shape) : Math.min(width, 920);
  const sheet = 'overflow-hidden rounded-[0.9rem] bg-white shadow-[0_24px_60px_-28px_rgba(14,27,77,0.5)]';

  return (
    <>
      <div ref={area} tabIndex={-1} className="flex min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none">
        {hasFailed && (
          <div className="m-auto text-center">
            <p role="status" className="text-[1.1rem] font-bold">This file didn't load.</p>
            <button type="button" onClick={() => setHasFailed(false)} className="mt-4 inline-flex min-h-14 items-center rounded-full bg-kol-blue px-7 text-[1.05rem] font-extrabold text-white outline-none hover:bg-kol-blue-deep focus-visible:ring-4 focus-visible:ring-kol-ink">Try again</button>
          </div>
        )}
        {!hasFailed && !drawn && (
          <div role="status" className="m-auto w-60 text-center">
            <p className="text-[1.1rem] font-bold">Opening…</p>
            <span aria-hidden="true" className="mt-4 block h-3 overflow-hidden rounded-full bg-kol-sky"><span className="block h-full w-1/3 animate-[loading_1.3s_ease-in-out_infinite_alternate] rounded-full bg-kol-blue" /></span>
            <p aria-hidden="true" className="mt-3 text-[0.98rem] tabular-nums text-kol-ink/75">{file || megabytes < 1 ? ' ' : `${Math.round(megabytes)} MB loaded`}</p>
          </div>
        )}
        {file && room.width > 0 && (
          <Document
            file={file.blob}
            onLoadSuccess={async pdf => {
              const { width: w, height: h } = (await pdf.getPage(1)).getViewport({ scale: 1 });
              setShape(w / h);
              setPages(pdf.numPages);
            }}
            onLoadError={() => setHasFailed(true)}
            loading={null}
            className={drawn ? 'relative m-auto' : 'invisible absolute'}
          >
            {shape > 0 && (drawn && drawn !== page ? [drawn, page] : [page]).map(number => (
              <Page
                key={number}
                pageNumber={number}
                width={size}
                loading={null}
                renderAnnotationLayer={false}
                renderTextLayer={false}
                onRenderSuccess={() => number === page && setDrawn(page)}
                className={number === drawn ? sheet : 'invisible absolute left-0 top-0'}
              />
            ))}
          </Document>
        )}
      </div>
      <div className="flex shrink-0 items-center justify-between gap-3 bg-white px-4 py-3 lg:px-8">
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => turn(-1)} disabled={page <= 1} aria-label="Previous page" className={`${round} bg-kol-sky hover:bg-[#C2DBFF] disabled:opacity-40`}><ArrowLeft className="size-5" strokeWidth={2.6} /></button>
          <p aria-live="polite" className="min-w-20 text-center text-[1.05rem] font-extrabold tabular-nums"><span className="sr-only">Page </span>{pages ? `${page} / ${pages}` : ' '}</p>
          <button type="button" onClick={() => turn(1)} disabled={page >= pages} aria-label="Next page" className={`${round} bg-kol-sky hover:bg-[#C2DBFF] disabled:opacity-40`}><ArrowRight className="size-5" strokeWidth={2.6} /></button>
        </div>
        <div className={`flex items-center gap-1.5 transition-opacity duration-300 ${file ? '' : 'pointer-events-none opacity-40'}`}>
          <a href={file?.url} target="_blank" rel="noopener" aria-label="Open in a new tab" className={`${round} bg-kol-sky hover:bg-[#C2DBFF] sm:w-auto sm:gap-2 sm:px-5`}><ExternalLink aria-hidden="true" className="size-5" strokeWidth={2.4} /><span aria-hidden="true" className="hidden font-extrabold sm:block">New tab</span></a>
          <a href={file?.url} download={saveAs} aria-label="Download" className={`${round} bg-kol-blue text-white hover:bg-kol-blue-deep sm:w-auto sm:gap-2 sm:px-5`}><Download aria-hidden="true" className="size-5" strokeWidth={2.4} /><span aria-hidden="true" className="hidden font-extrabold sm:block">Download</span></a>
        </div>
      </div>
    </>
  );
}
