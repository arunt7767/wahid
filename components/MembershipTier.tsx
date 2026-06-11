'use client';

import { motion } from 'framer-motion';

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type MembershipTierProps = {
  lang: 'ar' | 'en';
  strings: Translations;
  onApply: () => void;
};

const BENEFITS_EN = [
  'Early access to every live auction — before the public',
  'Personal acquisition advisor, available by WhatsApp',
  'Blockchain-verified ownership certificate for every purchase',
  'Invitations to private pre-sale viewings in Dubai',
  'Quarterly one-on-one with the WĀHID curation team',
  'First right of refusal on resale notifications',
];

const BENEFITS_AR = [
  'وصول مبكر لكل مزاد مباشر — قبل الجمهور',
  'مستشار اقتناء شخصي، متاح عبر واتساب',
  'شهادة ملكية موثقة على السلسلة لكل عملية شراء',
  'دعوات للعروض الخاصة قبل البيع في دبي',
  'لقاء فردي ربع سنوي مع فريق WĀHID للاختيار',
  'حق أول الرفض عند إشعارات إعادة البيع',
];

export default function MembershipTier({ lang, strings, onApply }: MembershipTierProps) {
  const isEn = lang === 'en';
  const benefits = isEn ? BENEFITS_EN : BENEFITS_AR;

  return (
    <section id="membership" className="border-t border-[var(--border)] bg-[var(--bg)] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-16 lg:grid-cols-[1fr_380px] lg:items-start">

          {/* Left — content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] uppercase tracking-[0.45em] text-gold">
              {strings.membershipBadge as string}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-[var(--text)]">
              {strings.membershipTitle as string}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
              {strings.membershipSubtitle as string}
            </p>

            {/* Benefits */}
            <ul className="mt-10 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 text-gold text-sm">◆</span>
                  <span className="text-sm leading-relaxed text-[var(--text)]/80">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onApply}
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-black transition-all duration-200 hover:bg-[var(--gold-bright)] hover:shadow-[0_0_40px_rgba(201,168,76,0.4)]"
              >
                {strings.membershipCta as string}
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 6.5h11M6.5 1l5.5 5.5-5.5 5.5" />
                </svg>
              </button>
              <p className="text-xs text-muted">{strings.membershipNote as string}</p>
            </div>
          </motion.div>

          {/* Right — membership card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            {/* Card */}
            <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-[var(--surface)] p-8 shadow-[0_0_60px_rgba(201,168,76,0.08)]">
              {/* Top gold line */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

              {/* Watermark */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-[0.04]" aria-hidden>
                <span className="font-display text-[10rem] font-semibold text-[var(--text)] leading-none">◆</span>
              </div>

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.45em] text-gold">{strings.membershipBadge as string}</p>
                    <p className="mt-1 font-display text-lg font-semibold text-[var(--text)]">WĀHID · وَاحِد</p>
                  </div>
                  <span className="rounded-full border border-gold/30 bg-gold/8 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-gold">
                    {isEn ? 'Founding' : 'تأسيسية'}
                  </span>
                </div>

                <div className="mt-10">
                  <p className="text-[11px] uppercase tracking-[0.3em] text-muted">{isEn ? 'Annual Access' : 'وصول سنوي'}</p>
                  <p className="mt-2 font-display text-[2.75rem] font-semibold leading-none text-[var(--text)]">
                    AED 25,000
                  </p>
                  <p className="mt-1 text-xs text-muted">/ {isEn ? 'year' : 'سنة'}</p>
                </div>

                <div className="mt-8 border-t border-[var(--border)] pt-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted mb-3">
                    {isEn ? 'Founding cohort' : 'المجموعة التأسيسية'}
                  </p>
                  {/* Progress bar — seats */}
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-[var(--text)]">{isEn ? '47 of 200 seats filled' : '47 من أصل 200 مقعد'}</span>
                    <span className="text-gold">23%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                    <div className="h-full w-[23%] rounded-full bg-gradient-to-r from-gold to-[var(--gold-bright)]" />
                  </div>
                </div>
              </div>

              {/* Bottom gold line */}
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
            </div>

            {/* Floating label */}
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.3em] text-muted/50">
              {isEn ? 'By invitation & application only' : 'بالدعوة والتقديم فقط'}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
