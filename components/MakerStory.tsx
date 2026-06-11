'use client';

import { motion } from 'framer-motion';

type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type MakerStoryProps = {
  lang: 'ar' | 'en';
  strings: Translations;
};

const MAKERS = [
  {
    name: 'Latifa Al Rashid',
    nameAR: 'لطيفة الراشد',
    discipline: 'Ceramics',
    disciplineAR: 'الخزف',
    location: 'Abu Dhabi, UAE',
    quote: 'Clay remembers every hand that touches it. I touch it once.',
    quoteAR: 'الطين يتذكر كل يد تلمسه. ألمسه مرة واحدة فقط.',
    initials: 'LA'
  },
  {
    name: 'Hamdan Craft House',
    nameAR: 'بيت حمدان للحرف',
    discipline: 'Heritage Objects',
    disciplineAR: 'القطع التراثية',
    location: 'Ras Al Khaimah, UAE',
    quote: 'A blade made for one family has no business being made twice.',
    quoteAR: 'النصل المصنوع لعائلة واحدة لا يجب أن يُصنع مرتين.',
    initials: 'HC'
  },
  {
    name: 'Mariam Yusuf',
    nameAR: 'مريم يوسف',
    discipline: 'Photography',
    disciplineAR: 'التصوير الفوتوغرافي',
    location: 'Dubai, UAE',
    quote: 'The light that morning will never return. Neither will the print.',
    quoteAR: 'الضوء في ذلك الصباح لن يعود. ولا الطبعة كذلك.',
    initials: 'MY'
  }
];

export default function MakerStory({ lang, strings }: MakerStoryProps) {
  const isEn = lang === 'en';

  return (
    <section id="makers" className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="text-[11px] uppercase tracking-[0.45em] text-gold">{strings.makersTitle}</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-[var(--text)]">
            {strings.makersSubtitle}
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {MAKERS.map((maker, i) => (
            <motion.div
              key={maker.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8 transition-all duration-300 hover:border-gold/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
            >
              {/* Decorative opening quote */}
              <div
                className="pointer-events-none absolute -top-6 -right-2 select-none font-display text-[7rem] leading-none text-gold/[0.06]"
                aria-hidden
              >
                "
              </div>

              {/* Avatar */}
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gradient-to-br from-gold/15 to-gold/5 font-display text-base font-semibold text-gold">
                {maker.initials}
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-semibold text-[var(--text)]">
                  {isEn ? maker.name : maker.nameAR}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-gold">
                  {isEn ? maker.discipline : maker.disciplineAR}
                </p>
                <p className="mt-0.5 text-xs text-muted">{maker.location}</p>
              </div>

              <blockquote className="mt-6 font-display text-[1rem] italic leading-relaxed text-[var(--text)]/75">
                "{isEn ? maker.quote : maker.quoteAR}"
              </blockquote>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
