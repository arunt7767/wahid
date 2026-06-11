'use client';

import { motion } from 'framer-motion';

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type StatementProps = {
  lang: 'ar' | 'en';
  strings: Translations;
};

export default function Statement({ lang, strings }: StatementProps) {
  const isEn = lang === 'en';

  return (
    <section className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] px-6 py-24 md:px-12 md:py-36">
      {/* Oversized background Arabic wordmark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none opacity-[0.04]"
        aria-hidden
      >
        <span className="font-display text-[clamp(6rem,20vw,18rem)] font-semibold leading-none text-[var(--text)] whitespace-nowrap">
          وَاحِد
        </span>
      </div>

      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(201,168,76,0.06),transparent_65%)]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-lg italic leading-relaxed text-muted md:text-xl"
        >
          {isEn
            ? "Limited edition is a lie. Numbered prints are not rare. \"Collector's items\" are manufactured."
            : 'الإصدار المحدود خدعة. الطبعات المرقمة ليست نادرة. "عناصر الجمع" تُصنع.'}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-8 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1.05] text-[var(--text)]"
        >
          {strings.statementTitle}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          style={{ transformOrigin: isEn ? 'left' : 'right' }}
          className="mt-10 h-px w-24 bg-gradient-to-r from-gold to-transparent"
        />
      </div>
    </section>
  );
}
