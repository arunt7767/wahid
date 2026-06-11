'use client';

import { motion } from 'framer-motion';

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type BrandOnboardingProps = {
  lang: 'ar' | 'en';
  strings: Translations;
};

function SubmitIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="12" y1="18" x2="12" y2="12" /><line x1="9" y1="15" x2="15" y2="15" />
    </svg>
  );
}
function ContractIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" />
    </svg>
  );
}
function AuthIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" />
    </svg>
  );
}
function LaunchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
    </svg>
  );
}

const STEPS_EN = [
  { num: '01', title: 'Propose', description: 'Submit your one-of-one — heritage object, bespoke commission, or brand exclusive. We review within 5 days.', Icon: SubmitIcon },
  { num: '02', title: 'Contract', description: 'Sign a legally-binding exclusivity agreement. Your item cannot be listed, sold, or reproduced anywhere else.', Icon: ContractIcon },
  { num: '03', title: 'Authenticate', description: 'WĀHID documents uniqueness, photographs the piece, and mints a permanent blockchain token with full provenance.', Icon: AuthIcon },
  { num: '04', title: 'Launch', description: 'Live auction to 200+ verified UHNW buyers. You receive the sale price minus WĀHID\'s 10–15% platform fee.', Icon: LaunchIcon },
];

const STEPS_AR = [
  { num: '01', title: 'التقديم', description: 'قدِّم قطعتك الفريدة — تراثية، أو بتكليف خاص، أو حصرية العلامة التجارية. نراجعها خلال 5 أيام.', Icon: SubmitIcon },
  { num: '02', title: 'العقد', description: 'وقِّع اتفاقية حصرية ملزمة قانونياً. لا يمكن إدراج قطعتك أو بيعها أو إعادة إنتاجها في أي مكان آخر.', Icon: ContractIcon },
  { num: '03', title: 'التوثيق', description: 'توثق WĀHID الفرادة وتصور القطعة وتسك رمزاً دائماً على السلسلة مع الأصل الكامل.', Icon: AuthIcon },
  { num: '04', title: 'الإطلاق', description: 'مزاد مباشر لأكثر من 200 مشترٍ ثري. تحصل على سعر البيع ناقصاً رسوم WĀHID 10–15%', Icon: LaunchIcon },
];

export default function BrandOnboarding({ lang, strings }: BrandOnboardingProps) {
  const isEn = lang === 'en';
  const steps = isEn ? STEPS_EN : STEPS_AR;

  return (
    <section id="brands" className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.45em] text-gold">{strings.brandBadge as string}</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-[var(--text)]">
              {strings.brandTitle as string}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {strings.brandSubtitle as string}
            </p>
          </div>
          <a
            href={`mailto:hello@wahid.ae?subject=${isEn ? 'Brand Partnership Enquiry' : 'استفسار شراكة العلامة التجارية'}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-gold/50 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold transition-all duration-200 hover:bg-gold/8 hover:border-gold hover:shadow-[0_0_30px_rgba(201,168,76,0.15)]"
          >
            {strings.brandCta as string}
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 6.5h11M6.5 1l5.5 5.5-5.5 5.5" />
            </svg>
          </a>
        </motion.div>

        {/* Process steps */}
        <div className="relative grid gap-8 lg:grid-cols-4">
          {/* Connecting line */}
          <div className="absolute top-8 left-8 right-8 hidden h-px bg-[var(--border)] lg:block" aria-hidden>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
              style={{ transformOrigin: isEn ? 'left' : 'right' }}
              className="h-full bg-gradient-to-r from-gold/50 via-gold/30 to-transparent"
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="flex flex-col gap-4"
            >
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-gold transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_30px_rgba(201,168,76,0.15)]">
                <step.Icon />
              </div>
              <div>
                <p className="font-mono text-[10px] text-muted/60">{step.num}</p>
                <h3 className="mt-1 text-lg font-semibold text-[var(--text)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fee callouts */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold mb-2">
              {isEn ? 'Listing fee' : 'رسوم الإدراج'}
            </p>
            <p className="font-display text-2xl font-semibold text-[var(--text)]">AED 50,000+</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {isEn
                ? 'Covers legal contract, authentication, blockchain minting, and launch marketing.'
                : 'تشمل العقد القانوني والمصادقة وسك السلسلة وتسويق الإطلاق.'}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6">
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold mb-2">
              {isEn ? 'Sale commission' : 'عمولة البيع'}
            </p>
            <p className="font-display text-2xl font-semibold text-[var(--text)]">10 – 15%</p>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {isEn
                ? 'Platform fee on the final hammer price. You receive the remainder immediately on settlement.'
                : 'رسوم المنصة على سعر المطرقة النهائي. تحصل على الباقي فور التسوية.'}
            </p>
          </div>
          <div className="rounded-2xl border border-gold/20 bg-gold/[0.04] p-6 sm:col-span-2 lg:col-span-1">
            <p className="text-[10px] uppercase tracking-[0.35em] text-gold mb-2">
              {isEn ? 'What brands get' : 'ما تحصل عليه العلامات'}
            </p>
            <p className="font-display text-2xl font-semibold text-[var(--text)]">
              {isEn ? 'UHNW Access' : 'وصول للأثرياء'}
            </p>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {isEn
                ? '200+ verified ultra-high-net-worth buyers. No mass audience — the right room.'
                : 'أكثر من 200 مشترٍ ثري موثق. لا جمهور واسع — الغرفة الصحيحة.'}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
