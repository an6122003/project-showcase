import React, { useEffect, useState } from 'react';
import { Loader, Lock } from 'lucide-react';

// The gift and the emails live on An's server, not in this public repo.
const JOIN_URL = 'https://chat.annguyen.work/list/join';
const PRIVACY_URL = 'https://chat.annguyen.work/privacy#email';
const CONSENT = 'Bấm nút là bạn đồng ý để An lưu email và gửi bạn prompt, bài viết mới. Muốn ngừng thì nhắn @anndaynee.';

type Saved = { email: string; text: string };

function readSaved(key: string): Saved | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    return saved?.email && saved?.text ? saved : null;
  } catch {
    return null;
  }
}

async function join(email: string, post: string, website = '') {
  const abort = new AbortController();
  const timer = window.setTimeout(() => abort.abort(), 15000);
  try {
    const response = await fetch(JOIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, post, website, consent: CONSENT }),
      signal: abort.signal,
    });
    if (response.status === 422) throw new Error('email');
    if (!response.ok) throw new Error('server');
    return (await response.json()).text as string;
  } finally {
    window.clearTimeout(timer);
  }
}

export function EmailGate({ post, preview, what = 'prompt', children }: { post: string; preview: string; what?: string; children: (text: string) => React.ReactNode }) {
  const key = `gift:${post}`;
  const [saved, setSaved] = useState<Saved | null>(() => readSaved(key));
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  const keep = (next: Saved) => {
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Private browsing: it stays open until the page is closed.
    }
  };

  // Someone who unlocked it before gets the newest version
  useEffect(() => {
    const before = readSaved(key);
    if (!before) return;
    join(before.email, post).then(text => text && keep({ email: before.email, text })).catch(() => {});
  }, [key, post]);

  if (saved) return <>{children(saved.text)}</>;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSending) return;
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
      setError('Email chưa đúng. Bạn kiểm tra lại nha.');
      return;
    }
    setIsSending(true);
    setError('');
    try {
      const text = await join(clean, post, website);
      if (!text) throw new Error('server');
      keep({ email: clean, text });
    } catch (reason) {
      setError(reason instanceof Error && reason.message === 'email'
        ? 'Email chưa đúng. Bạn kiểm tra lại nha.'
        : 'Chưa gửi được. Bạn thử lại sau ít phút nha.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-2xl border border-blue-200 bg-white/85 shadow-sm">
      <p aria-hidden="true" className="max-h-32 select-none overflow-hidden whitespace-pre-wrap px-4 pt-4 text-[15px] font-medium leading-relaxed text-slate-800 [mask-image:linear-gradient(to_bottom,black_15%,transparent)]">{preview}</p>
      <form onSubmit={submit} noValidate className="px-4 pb-4 pt-2">
        <label htmlFor={`email-${post}`} className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Lock className="h-4 w-4 text-blue-700" />
          Điền email để mở {what}
        </label>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            id={`email-${post}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={200}
            placeholder="ban@gmail.com"
            value={email}
            onChange={event => setEmail(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={`note-${post}`}
            className="min-h-12 w-full min-w-0 flex-1 rounded-xl border border-slate-400 bg-white px-4 text-base font-medium text-slate-900 outline-none placeholder:text-slate-500 focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
          />
          <button type="submit" disabled={isSending} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 text-base font-bold text-white transition hover:bg-blue-800 disabled:opacity-70">
            {isSending && <Loader className="h-4 w-4 animate-spin" />}
            Mở {what}
          </button>
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={event => setWebsite(event.target.value)} className="hidden" />
        <p role="alert" className="text-sm font-semibold text-red-700 [&:not(:empty)]:mt-2">{error}</p>
        <p id={`note-${post}`} className="mt-3 text-[13px] font-medium leading-relaxed text-slate-600">
          {CONSENT}{' '}
          <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-2">Quyền riêng tư</a>
        </p>
      </form>
    </div>
  );
}
