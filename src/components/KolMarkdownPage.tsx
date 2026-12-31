import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, FileText, Loader, MoveHorizontal, Play } from 'lucide-react';
import { EmailGate } from './EmailGate';

function resolveAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

function resolveMarkdownUrl(url: string) {
  if (/^https?:\/\//.test(url)) return url;
  return resolveAsset(url);
}

function parseInline(text: string) {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text))) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    if (match[1] && match[2]) {
      parts.push(
        <a key={match.index} href={resolveMarkdownUrl(match[2])} target={/^https?:\/\//.test(match[2]) ? '_blank' : undefined} rel={/^https?:\/\//.test(match[2]) ? 'noopener noreferrer' : undefined} className="font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4">
          {match[1]}
        </a>,
      );
    } else if (match[3]) {
      parts.push(
        <code key={match.index} className="rounded-md bg-blue-100 px-1.5 py-0.5 text-[0.9em] font-semibold text-blue-800">
          {match[3]}
        </code>,
      );
    } else if (match[4]) {
      parts.push(<strong key={match.index}>{match[4]}</strong>);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

async function copyText(text: string) {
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

// ```prompt blocks: wrapped text with a copy button
function PromptBlock({ text, isLong = false }: { text: string; isLong?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await copyText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-blue-200 bg-white/85 shadow-sm">
      <p tabIndex={isLong ? 0 : undefined} className={`whitespace-pre-wrap break-words px-4 pt-4 text-[15px] font-medium leading-relaxed text-slate-800 ${isLong ? 'max-h-96 overflow-y-auto' : ''}`}>{text}</p>
      <div className={`flex justify-end p-2 ${isLong ? 'border-t border-blue-100' : ''}`}>
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-100 px-4 text-sm font-bold text-blue-800 transition hover:bg-blue-200">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span aria-live="polite">{copied ? 'Đã chép' : 'Chép prompt'}</span>
        </button>
      </div>
    </div>
  );
}

// ```file name.md blocks: the lines inside are a whole file, to download or copy
function FileBlock({ name, text }: { name: string; text: string }) {
  const [copied, setCopied] = useState(false);

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const copy = async () => {
    await copyText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-blue-200 bg-white/85 shadow-sm">
      <div className="flex items-center gap-3 px-4 pt-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-800"><FileText className="h-6 w-6" /></span>
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-slate-900">{name}</p>
          <p className="text-sm font-medium text-slate-600">{Math.max(1, Math.round(new Blob([text]).size / 1024))} KB, mở bằng app ghi chú nào cũng được</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4 sm:flex-row">
        <button type="button" onClick={download} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 text-base font-bold text-white transition hover:bg-blue-800">
          <Download className="h-5 w-5" />
          Tải file
        </button>
        <button type="button" onClick={copy} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-100 px-6 text-base font-bold text-blue-800 transition hover:bg-blue-200">
          {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
          <span aria-live="polite">{copied ? 'Đã chép' : 'Chép cả file'}</span>
        </button>
      </div>
      <p tabIndex={0} className="max-h-72 overflow-y-auto whitespace-pre-wrap break-words border-t border-blue-100 px-4 py-4 text-[13px] font-medium leading-relaxed text-slate-700">{text}</p>
    </div>
  );
}

// ```compare blocks: line 1 the picture before, line 2 the picture after, line 3 the caption. Drag to compare.
function CompareBlock({ before, after, caption }: { before: string; after: string; caption: string }) {
  const [cut, setCut] = useState(50);

  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-sm">
      <div className="relative select-none overflow-hidden rounded-xl focus-within:ring-4 focus-within:ring-blue-300">
        <img src={resolveMarkdownUrl(after)} alt={`Sau: ${caption}`} loading="lazy" draggable={false} className="block w-full" />
        <img src={resolveMarkdownUrl(before)} alt={`Trước: ${caption}`} loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }} />
        <span className={`absolute left-3 top-3 rounded-lg bg-slate-950/80 px-3 py-1 text-sm font-bold text-white transition-opacity ${cut < 18 ? 'opacity-0' : ''}`}>Trước</span>
        <span className={`absolute right-3 top-3 rounded-lg bg-blue-700 px-3 py-1 text-sm font-bold text-white transition-opacity ${cut > 82 ? 'opacity-0' : ''}`}>Sau</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white shadow-lg" style={{ left: `${cut}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg"><MoveHorizontal className="h-6 w-6" /></span>
        </div>
        <input type="range" min={0} max={100} value={cut} onChange={event => setCut(Number(event.target.value))} aria-label={`Kéo để so trước và sau: ${caption}`} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      {caption && <figcaption className="px-2 pb-1 pt-2 text-center text-sm font-medium text-slate-600">{caption}</figcaption>}
    </figure>
  );
}

function renderMarkdown(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const nodes: React.ReactNode[] = [];
  let listItems: string[] = [];
  let codeLines: string[] = [];
  let codeLanguage = '';
  let isInCodeBlock = false;

  const flushList = () => {
    if (!listItems.length) return;
    nodes.push(
      <ul key={`list-${nodes.length}`} className="my-4 space-y-2 pl-5 text-sm font-medium leading-relaxed text-slate-600">
        {listItems.map(item => (
          <li key={item} className="list-disc">{parseInline(item)}</li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      flushList();

      if (isInCodeBlock && (codeLanguage === 'prompt' || codeLanguage === 'prompt long')) {
        nodes.push(<PromptBlock key={`prompt-${index}`} text={codeLines.join('\n')} isLong={codeLanguage === 'prompt long'} />);
        codeLines = [];
        codeLanguage = '';
        isInCodeBlock = false;
      } else if (isInCodeBlock && codeLanguage === 'compare') {
        const [before = '', after = '', caption = ''] = codeLines.map(item => item.trim()).filter(Boolean);
        nodes.push(<CompareBlock key={`compare-${index}`} before={before} after={after} caption={caption} />);
        codeLines = [];
        codeLanguage = '';
        isInCodeBlock = false;
      } else if (isInCodeBlock && codeLanguage.startsWith('file ')) {
        nodes.push(<FileBlock key={`file-${index}`} name={codeLanguage.slice(5).trim()} text={codeLines.join('\n')} />);
        codeLines = [];
        codeLanguage = '';
        isInCodeBlock = false;
      } else if (isInCodeBlock && codeLanguage.startsWith('gate ')) {
        // ```gate post-name: the lines inside are the public preview, the rest opens with an email
        nodes.push(
          <EmailGate key={`gate-${index}`} post={codeLanguage.slice(5).trim()} preview={codeLines.join('\n')}>
            {text => <PromptBlock text={text} isLong />}
          </EmailGate>,
        );
        codeLines = [];
        codeLanguage = '';
        isInCodeBlock = false;
      } else if (isInCodeBlock && codeLanguage.startsWith('gate-page ')) {
        // ```gate-page post-name what it opens: like gate, but the gift is a piece of the post (markdown), not one prompt
        const [post, ...what] = codeLanguage.slice(10).trim().split(/\s+/);
        nodes.push(
          <EmailGate key={`gate-${index}`} post={post} preview={codeLines.join('\n')} what={what.join(' ') || undefined}>
            {text => <div>{renderMarkdown(text)}</div>}
          </EmailGate>,
        );
        codeLines = [];
        codeLanguage = '';
        isInCodeBlock = false;
      } else if (isInCodeBlock) {
        nodes.push(
          <div key={`code-${index}`} className="my-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
            {codeLanguage && (
              <div className="border-b border-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {codeLanguage}
              </div>
            )}
            <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-slate-100">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>,
        );
        codeLines = [];
        codeLanguage = '';
        isInCodeBlock = false;
      } else {
        isInCodeBlock = true;
        codeLanguage = trimmed.slice(3).trim();
      }
      return;
    }

    if (isInCodeBlock) {
      codeLines.push(line);
      return;
    }

    if (!trimmed) {
      flushList();
      return;
    }

    if (trimmed.startsWith('- ')) {
      listItems.push(trimmed.slice(2));
      return;
    }

    flushList();

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    const buttonMatch = trimmed.match(/^\[\[([^\]]+)\]\]\(([^)]+)\)$/); // [[Label]](/link) on its own line is a big button
    if (imageMatch) {
      nodes.push(
        <figure key={index} className="my-6 overflow-hidden rounded-2xl border border-white/70 bg-white/70 p-2 shadow-sm">
          <img src={resolveMarkdownUrl(imageMatch[2])} alt={imageMatch[1]} loading="lazy" className="w-full rounded-xl object-cover" />
          {imageMatch[1] && <figcaption className="px-2 pb-1 pt-2 text-center text-xs font-medium text-slate-500">{imageMatch[1]}</figcaption>}
        </figure>,
      );
    } else if (buttonMatch) {
      nodes.push(
        <a key={index} href={resolveMarkdownUrl(buttonMatch[2])} className="my-6 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-blue-700 px-6 text-base font-bold text-white shadow-lg shadow-blue-900/20 transition hover:bg-blue-800">
          <Play className="h-5 w-5 fill-current" />
          {buttonMatch[1]}
        </a>,
      );
    } else if (trimmed.startsWith('# ')) {
      nodes.push(<h1 key={index} className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{parseInline(trimmed.slice(2))}</h1>);
    } else if (trimmed.startsWith('## ')) {
      nodes.push(<h2 key={index} className="mt-8 text-xl font-bold tracking-tight text-slate-900">{parseInline(trimmed.slice(3))}</h2>);
    } else if (trimmed.startsWith('### ')) {
      nodes.push(<h3 key={index} className="mt-6 text-base font-bold tracking-tight text-slate-800">{parseInline(trimmed.slice(4))}</h3>);
    } else if (trimmed.startsWith('> ')) {
      nodes.push(
        <blockquote key={index} className="my-5 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-sm font-medium leading-relaxed text-slate-600">
          {parseInline(trimmed.slice(2))}
        </blockquote>,
      );
    } else {
      nodes.push(<p key={index} className="my-4 text-sm font-medium leading-relaxed text-slate-600">{parseInline(trimmed)}</p>);
    }
  });

  flushList();
  if (isInCodeBlock) {
    nodes.push(
      <div key="code-unclosed" className="my-5 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-sm">
        {codeLanguage && (
          <div className="border-b border-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {codeLanguage}
          </div>
        )}
        <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-slate-100">
          <code>{codeLines.join('\n')}</code>
        </pre>
      </div>,
    );
  }
  return nodes;
}

export function KolMarkdownPage({ markdownPath }: { markdownPath: string }) {
  const [markdown, setMarkdown] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(false);

    fetch(resolveAsset(markdownPath))
      .then(response => {
        if (!response.ok) throw new Error('Markdown not found');
        return response.text();
      })
      .then(text => {
        if (!cancelled) {
          setMarkdown(text);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [markdownPath]);

  return (
    <div className="min-h-screen bg-[#E6F0FA] bg-gradient-to-br from-[#DAE8F7] via-[#E8F4F8] to-[#EEF4FC] px-4 py-8 font-sans">
      <article className="mx-auto max-w-2xl rounded-[2rem] border border-white/70 bg-white/60 p-6 shadow-[0_24px_60px_rgba(50,100,150,0.14)] backdrop-blur-xl sm:p-8">
        <a href="/kol" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 shadow-sm transition hover:bg-white">
          <ArrowLeft className="h-4 w-4" />
          Back to KOL
        </a>

        {isLoading && (
          <div className="flex min-h-60 items-center justify-center">
            <Loader className="h-6 w-6 animate-spin text-blue-600" />
          </div>
        )}

        {error && <p className="text-sm font-medium text-slate-600">Could not load this document.</p>}

        {!isLoading && !error && <div>{renderMarkdown(markdown)}</div>}
      </article>
    </div>
  );
}
