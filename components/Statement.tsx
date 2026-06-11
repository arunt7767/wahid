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

const pillarsEN = [
  {
    number: '01',
    title: 'Singular Excellence',
    body: 'A single object made with full soul is worth more than a thousand editions. We build nothing that can be copied — or we do not build at all.',
  },
  {
    number: '02',
    title: 'Authentic Legacy',
    body: 'What cannot be verified cannot be trusted. Every piece on WĀHID carries an unbroken, on-chain record of origin — a permanent truth that no forger can alter.',
  },
  {
    number: '03',
    title: 'Think Before Others Do',
    body: 'The Emirates rewrote what a city, a nation, an ambition could be. WĀHID applies that same defiance to the idea of ownership — before the rest of the world catches up.',
  },
];

const pillarsAR = [
  {
    number: '٠١',
    title: 'التميز الفريد',
    body: 'قطعة واحدة مصنوعة بروح كاملة تستحق أكثر من ألف نسخة. لا نبني شيئاً يمكن تقليده — أو لا نبني على الإطلاق.',
  },
  {
    number: '٠٢',
    title: 'الإرث الحقيقي',
    body: 'ما لا يمكن التحقق منه لا يمكن الوثوق به. كل قطعة في وَاحِد تحمل سجلاً متواصلاً على السلسلة — حقيقة دائمة لا يستطيع أي مزيف تغييرها.',
  },
  {
    number: '٠٣',
    title: 'فكّر قبل الآخرين',
    body: 'أعادت الإمارات كتابة ما يمكن أن تكون عليه المدينة والأمة والطموح. يطبّق وَاحِد الروح ذاتها من التحدي على مفهوم الملكية — قبل أن يستيقظ بقية العالم.',
  },
];

export default function Statement({ lang, strings }: StatementProps) {
  const isEn = lang === 'en';
  const pillars = isEn ? pillarsEN : pillarsAR;

  return (
    <section
      id="philosophy"
      className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] px-6 py-24 md:px-12 md:py-36"
    >
      {/* Oversized background Arabic wordmark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none opacity-[0.03]"
        aria-hidden
      >
        <span className="font-display text-[clamp(6rem,22vw,20rem)] font-semibold leading-none text-[var(--text)] whitespace-nowrap">
          وَاحِد
        </span>
      </div>

      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(201,168,76,0.07),transparent_65%)]" />

      <div className="relative mx-auto max-w-5xl">

        {/* Badge */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[11px] uppercase tracking-[0.5em] text-gold"
        >
          {isEn ? 'Our Philosophy' : 'فلسفتنا'}
        </motion.p>

        {/* Section heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mt-5 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.08] text-[var(--text)]"
        >
          {isEn
            ? 'Built on a philosophy of singularity.'
            : 'مبنيٌّ على فلسفة الفرادة.'}
        </motion.h2>

        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ transformOrigin: isEn ? 'left' : 'right' }}
          className="mt-8 h-px w-20 bg-gradient-to-r from-gold to-transparent"
        />

        {/* Quote block */}
        <motion.blockquote
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-14 border-l-2 border-gold/60 pl-8 md:pl-10"
          style={isEn ? {} : { borderLeft: 'none', borderRight: '2px solid rgba(201,168,76,0.6)', paddingLeft: 0, paddingRight: '2.5rem' }}
        >
          <p className="font-display text-[clamp(1.25rem,2.5vw,2rem)] font-medium italic leading-snug text-[var(--text)]">
            {isEn
              ? '"Think big. Think different. Think before others do."'
              : '"فكّر بشكل كبير. فكّر بشكل مختلف. فكّر قبل الآخرين."'}
          </p>
          <footer className="mt-5 flex flex-col gap-0.5">
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold">
              {isEn
                ? 'H.H. Sheikh Mohammed bin Rashid Al Maktoum'
                : 'صاحب السمو الشيخ محمد بن راشد آل مكتوم'}
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted/60">
              {isEn
                ? 'Ruler of Dubai · Vice President & Prime Minister of the UAE'
                : 'حاكم دبي · نائب رئيس الدولة ورئيس مجلس الوزراء'}
            </span>
          </footer>
        </motion.blockquote>

        {/* Connecting paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 max-w-2xl text-base leading-[1.85] text-muted md:text-lg"
        >
          {isEn
            ? "Sheikh Mohammed did not build Dubai to be a bigger version of what existed. He built it to be something the world had never seen — singular, proven, and permanent. WĀHID was founded on the same conviction: that in a world flooded with editions, prints, and imitations, the only thing worth owning is the object that exists once."
            : "لم يبنِ الشيخ محمد دبي لتكون نسخةً أكبر مما كان موجوداً. بناها لتكون شيئاً لم يسبق للعالم رؤيته — فريدة، موثقة، ودائمة. تأسّس وَاحِد على الاقتناع ذاته: أنه في عالم غارق بالإصدارات والطبعات والتقليد، الشيء الوحيد الذي يستحق الامتلاك هو ذاك الذي لا يوجد منه سوى نسخة واحدة."}
        </motion.p>

        {/* Pillars */}
        <div className="mt-20 grid gap-10 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 * i }}
            >
              <p className="font-display text-[2.5rem] font-semibold leading-none text-gold/20 tabular-nums">
                {pillar.number}
              </p>
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text)]">
                {pillar.title}
              </h3>
              <div className="mt-2 h-px w-8 bg-gold/40" />
              <p className="mt-4 text-sm leading-[1.8] text-muted">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing manifesto line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 font-display text-[clamp(1.1rem,2.5vw,1.6rem)] font-semibold italic text-[var(--text)]/70"
        >
          {isEn
            ? strings.statementTitle as string
            : strings.statementTitle as string}
        </motion.p>
      </div>
    </section>
  );
}
