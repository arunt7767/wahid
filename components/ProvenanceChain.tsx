'use client';

import { motion } from 'framer-motion';

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type ProvenanceChainProps = {
  lang: 'ar' | 'en';
  strings: Translations;
};

function MadeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
    </svg>
  );
}
function VerifiedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}
function MintedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M8 12h8M12 8v8" />
    </svg>
  );
}
function SoldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function ResoldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 014-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 01-4 4H3" />
    </svg>
  );
}

const STEPS = [
  { num: '01', title: 'Made',     titleAR: 'الصنع',        description: 'Maker creates the piece',          descriptionAR: 'يبدع الصانع القطعة',             Icon: MadeIcon },
  { num: '02', title: 'Verified', titleAR: 'التحقق',       description: 'WĀHID authenticates uniqueness',   descriptionAR: 'توثيق فرادة القطعة',              Icon: VerifiedIcon },
  { num: '03', title: 'Minted',   titleAR: 'السك',         description: 'Token issued on-chain',            descriptionAR: 'إصدار الرمز على السلسلة',         Icon: MintedIcon },
  { num: '04', title: 'Sold',     titleAR: 'المباع',       description: 'Ownership transfers, sealed',      descriptionAR: 'نقل الملكية ويُغلق الأصل',        Icon: SoldIcon },
  { num: '05', title: 'Resold',   titleAR: 'إعادة البيع',  description: 'Transfer records royalty on-chain', descriptionAR: 'تسجيل الملكية وحقوق إعادة البيع', Icon: ResoldIcon }
];

export default function ProvenanceChain({ lang, strings }: ProvenanceChainProps) {
  const isEn = lang === 'en';

  return (
    <section id="provenance" className="border-t border-[var(--border)] bg-[var(--bg)] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="text-[11px] uppercase tracking-[0.45em] text-gold">{strings.provenanceTitle}</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-[var(--text)]">
            {strings.provenanceSubtitle}
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="absolute top-8 left-8 right-8 hidden h-px bg-[var(--border)] lg:block" aria-hidden>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: 'easeOut', delay: 0.2 }}
              style={{ transformOrigin: isEn ? 'left' : 'right' }}
              className="h-full bg-gradient-to-r from-gold/50 via-gold/30 to-gold/10"
            />
          </div>

          <div className="grid gap-10 lg:grid-cols-5">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="flex flex-col gap-4"
              >
                {/* Node */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-gold transition-all duration-300 hover:border-gold/60 hover:shadow-[0_0_30px_rgba(201,168,76,0.18)]">
                  <step.Icon />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-muted/60">{step.num}</p>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--text)]">
                    {isEn ? step.title : step.titleAR}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {isEn ? step.description : step.descriptionAR}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
