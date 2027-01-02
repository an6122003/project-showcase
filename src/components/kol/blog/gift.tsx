import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Loader } from 'lucide-react';
import { motion, useAnimate, useReducedMotion } from 'motion/react';

// The gift and the emails live on An's server, not in this public repo.
const JOIN_URL = 'https://chat.annguyen.work/list/join';
const PRIVACY_URL = 'https://chat.annguyen.work/privacy#email';
// The server keeps these exact words with every email: they are the record of what each person agreed to.
const CONSENT = 'Bấm nút là bạn đồng ý nhận bản tin của An: prompt, bài viết mới, đôi khi giới thiệu sản phẩm, dịch vụ của An. Ngừng lúc nào cũng được.';
const WRONG_EMAIL = 'Email chưa đúng. Bạn kiểm tra lại nha.';
const WRONG_GMAIL = 'Hình như bạn gõ nhầm đuôi email. Đúng là @gmail.com nha.';
// gmail.con, gmail.co, gmil.com…: mail sent there never reaches the visitor.
const GMAIL_TYPO = /@(?:gmail\.(?!com$).*|(?:gmil|gmal|gmai|gamil|gmial|gnail|gmaill|gmali|gmaio|gmailc)\.(?:com|con|cm|om))$/i;
const NOT_SENT = 'Chưa gửi được. Bạn thử lại sau ít phút nha.';

type Saved = { email: string; text: string };

function readSaved(key: string): Saved | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    return saved?.email && saved?.text ? saved : null;
  } catch {
    return null;
  }
}

/** "again" only fetches the newest gift for someone who already has it: nobody pressed anything, so the server stores nothing. */
async function join(email: string, post: string, { website = '', again = false } = {}) {
  const abort = new AbortController();
  const timer = window.setTimeout(() => abort.abort(), 15000);
  try {
    const response = await fetch(JOIN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(again ? { email, post, again } : { email, post, website, consent: CONSENT }),
      signal: abort.signal,
    });
    if (response.status === 422) throw new Error('email');
    if (!response.ok) throw new Error('server');
    return (await response.json()).text as string;
  } finally {
    window.clearTimeout(timer);
  }
}

type Gift = {
  isOpen: boolean;
  isSending: boolean;
  /** Counts up each time someone opens the gift on this visit, so the page can celebrate it once. */
  openings: number;
  text: string;
  /** Gives back what went wrong, or nothing when the gift is open. */
  open: (email: string, website: string) => Promise<string>;
};

const GiftContext = createContext<Gift | null>(null);

export function useGift() {
  const gift = useContext(GiftContext);
  if (!gift) throw new Error('useGift needs a GiftProvider');
  return gift;
}

export function GiftProvider({ post, children }: { post: string; children: React.ReactNode }) {
  const key = `gift:${post}`;
  const [saved, setSaved] = useState<Saved | null>(() => readSaved(key));
  const [isSending, setIsSending] = useState(false);
  const isBusy = useRef(false);
  const [openings, setOpenings] = useState(0);

  const keep = (next: Saved) => {
    setSaved(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Private browsing: it stays open until the page is closed.
    }
  };

  // Someone who unlocked it before gets the newest version.
  useEffect(() => {
    const before = readSaved(key);
    if (!before) return;
    join(before.email, post, { again: true }).then(text => text && keep({ email: before.email, text })).catch(() => {});
  }, [key, post]);

  const open = async (email: string, website: string) => {
    // Two clicks in a row must not send twice, so this can't wait for the next render.
    if (isBusy.current) return '';
    isBusy.current = true;
    setIsSending(true);
    try {
      const text = await join(email, post, { website });
      if (!text) throw new Error('server');
      keep({ email, text });
      setOpenings(count => count + 1);
      return '';
    } catch (reason) {
      return reason instanceof Error && reason.message === 'email' ? WRONG_EMAIL : NOT_SENT;
    } finally {
      isBusy.current = false;
      setIsSending(false);
    }
  };

  return <GiftContext.Provider value={{ isOpen: Boolean(saved), isSending, openings, text: saved?.text ?? '', open }}>{children}</GiftContext.Provider>;
}

/** The email form, always on a blue surface. "pill" puts the field and the button in one white pill. */
export function EmailForm({ id, label, button, look, className = '' }: { id: string; label: string; button: string; look: 'pill' | 'large'; className?: string }) {
  const gift = useGift();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [row, animateRow] = useAnimate<HTMLDivElement>();
  const input = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  const isPill = look === 'pill';

  const fail = (message: string) => {
    setError(message);
    if (!reduced) animateRow(row.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.45 });
    input.current?.focus({ preventScroll: true });
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (gift.isSending) return;
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
      fail(WRONG_EMAIL);
      return;
    }
    if (GMAIL_TYPO.test(clean)) {
      fail(WRONG_GMAIL);
      return;
    }
    setError('');
    const problem = await gift.open(clean, website);
    if (problem) fail(problem);
  };

  return (
    <form onSubmit={submit} noValidate className={`text-white [container-type:inline-size] ${className}`}>
      <label htmlFor={id} className={isPill ? 'block text-balance text-[1.15rem] font-bold leading-snug lg:text-[1.25rem]' : 'block text-balance text-[clamp(1.7rem,8.4cqw,2.6rem)] font-extrabold leading-[1.04] tracking-[-0.03em]'}>{label}</label>
      <div
        ref={row}
        className={isPill ? 'mt-3 flex items-center rounded-full bg-white p-1.5 shadow-[0_24px_60px_-24px_rgba(6,20,80,0.75)] focus-within:ring-4 focus-within:ring-kol-butter' : 'mt-5 flex flex-col gap-2.5 @lg:flex-row'}
      >
        <input
          ref={input}
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={200}
          placeholder="ban@gmail.com"
          value={email}
          onChange={event => {
            setEmail(event.target.value);
            setError('');
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : `${id}-note`}
          className={`min-h-13 w-full min-w-0 flex-1 text-ellipsis rounded-full bg-white text-[1.05rem] font-semibold text-kol-ink outline-none placeholder:font-medium placeholder:text-kol-ink/60 ${isPill ? 'pl-5 pr-2 @md:pl-6' : 'px-6 @max-lg:min-h-14 @max-lg:flex-none focus:ring-4 focus:ring-kol-butter'}`}
        />
        <motion.button
          type="submit"
          aria-disabled={gift.isSending}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          className={`group inline-flex min-h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-kol-butter text-[1.05rem] font-extrabold tracking-[-0.01em] text-kol-ink outline-none transition-colors duration-300 hover:bg-[#FFE27A] focus-visible:ring-4 focus-visible:ring-kol-ink ${isPill ? 'px-5 @md:px-6' : 'px-6 @max-lg:min-h-14'}`}
        >
          {button}
          {gift.isSending ? <Loader className="size-5 animate-spin" /> : <ArrowRight className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />}
        </motion.button>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={event => setWebsite(event.target.value)} className="hidden" />
      <p id={`${id}-error`} role="alert" className="text-[0.93rem] font-bold leading-snug text-[#8A1033] [&:not(:empty)]:mt-3 [&:not(:empty)]:inline-block [&:not(:empty)]:rounded-[1.1rem] [&:not(:empty)]:bg-kol-pink [&:not(:empty)]:px-3.5 [&:not(:empty)]:py-1.5">{error}</p>
      <p id={`${id}-note`} className="mt-3.5 text-pretty text-[0.88rem] font-medium leading-relaxed text-white">
        {CONSENT}{' '}
        <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-white">Quyền riêng tư</a>
      </p>
    </form>
  );
}

/** Shown where the form was, once the gift is open. */
export function OpenedNote({ className = '' }: { className?: string }) {
  return (
    <p role="status" className={`flex items-center gap-3 text-[1.05rem] font-bold leading-snug ${className}`}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-kol-blue text-white"><Check className="size-5" strokeWidth={3} /></span>
      Mở rồi nè. Lần sau bạn vào lại, trang tự mở sẵn.
    </p>
  );
}
