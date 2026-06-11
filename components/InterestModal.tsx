'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

type Item = {
  id: string;
  name: string;
  nameAR: string;
};

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type InterestModalProps = {
  open: boolean;
  item: Item;
  lang: 'ar' | 'en';
  strings: Translations;
  onClose: () => void;
};

export default function InterestModal({ open, item, lang, strings, onClose }: InterestModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  if (!open) return null;

  const itemLabel = `${strings.itemInterest} ${lang === 'ar' ? item.nameAR : item.name}`;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setStatus('submitting');
    try {
      await fetch('/api/interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, note, item: lang === 'ar' ? item.nameAR : item.name })
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 px-4 pb-4 pt-20 backdrop-blur-md sm:items-center sm:pb-8"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_40px_120px_rgba(0,0,0,0.55)]"
      >
        {/* Gold top accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-muted transition-all duration-200 hover:border-gold/40 hover:text-[var(--text)]"
        >
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M1 1l9 9M10 1L1 10" />
          </svg>
        </button>

        <div className="p-8">
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-5 py-8 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-xl text-gold">
                ◆
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--text)]">{strings.thankYou}</h2>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{strings.thankYouSubtitle}</p>
              </div>
            </motion.div>
          ) : (
            <div>
              <div className="mb-7 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/8 text-gold">
                  ◆
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--text)]">
                  {lang === 'ar' ? 'نحن ممتنون لاهتمامك.' : 'We are honoured by your interest.'}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {lang === 'ar'
                    ? 'WĀHID في مرحلته التأسيسية.'
                    : 'WĀHID is in its founding phase — a quiet period before we open.'}
                </p>
              </div>

              <div className="mb-6 rounded-2xl border border-gold/15 bg-gold/5 px-4 py-3 text-center text-sm text-gold">
                {itemLabel}
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-muted">
                    {strings.formName}
                  </label>
                  <input
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,168,76,0.1)]"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ar' ? 'اسمك' : 'Your name'}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-muted">
                    {strings.formEmail}
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,168,76,0.1)]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={lang === 'ar' ? 'بريدك الإلكتروني' : 'your@email.com'}
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-muted">
                    {strings.formNote}
                  </label>
                  <textarea
                    className="h-24 w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] outline-none transition focus:border-gold focus:shadow-[0_0_0_3px_rgba(201,168,76,0.1)]"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full rounded-full bg-gold py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-black transition-all duration-200 hover:bg-[var(--gold-bright)] hover:shadow-[0_0_30px_rgba(201,168,76,0.35)] disabled:opacity-55"
                >
                  {status === 'submitting'
                    ? (lang === 'ar' ? 'جاري الإرسال...' : 'Submitting...')
                    : strings.reserveButton}
                </button>
                {status === 'error' && (
                  <p className="text-center text-xs text-red-400">
                    {lang === 'ar' ? 'حدث خطأ، حاول مرة أخرى.' : 'Something went wrong. Please try again.'}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
