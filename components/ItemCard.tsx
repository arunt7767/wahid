'use client';

import { motion } from 'framer-motion';

type TranslationStrings = {
  nav: string[];
  [key: string]: string | string[];
};

type ItemCardProps = {
  item: {
    id: string;
    name: string;
    nameAR: string;
    category: string;
    categoryAR: string;
    maker: string;
    makerAR: string;
    location: string;
    description: string;
    descriptionAR: string;
    currentBid: number;
    buyNow: number;
    bids: number;
    tokenId: string;
    image: string;
    currency: string;
    flash: boolean;
  };
  lang: 'ar' | 'en';
  countdown: string;
  labels: TranslationStrings;
  onInterest: () => void;
};

function formatCurrency(value: number) {
  return `AED ${value.toLocaleString()}`;
}

export default function ItemCard({ item, lang, countdown, labels, onInterest }: ItemCardProps) {
  const isAr = lang === 'ar';

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 hover:-translate-y-2 hover:border-gold/30 hover:shadow-[0_32px_80px_rgba(0,0,0,0.4),0_0_60px_rgba(201,168,76,0.08)] ${item.flash ? 'bid-flash' : ''}`}
    >
      {/* Image */}
      <div className="relative h-72 overflow-hidden md:h-80">
        <img
          src={item.image}
          alt={isAr ? item.nameAR : item.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/10 to-transparent" />

        {/* Category badge */}
        <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
          <span className="inline-block rounded-full border border-gold/30 bg-black/55 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-gold backdrop-blur-sm">
            {isAr ? item.categoryAR : item.category}
          </span>
        </div>

        {/* 1/1 badge */}
        <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4">
          <span className="inline-block rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white/60 backdrop-blur-sm">
            1 / 1
          </span>
        </div>

        {/* Item number watermark */}
        <div className="absolute bottom-3 right-4 rtl:right-auto rtl:left-4 select-none" aria-hidden>
          <span className="font-display text-[4.5rem] font-semibold leading-none text-white/[0.07]">
            {item.id}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div>
          <h3 className="font-display text-[1.35rem] font-semibold leading-tight text-[var(--text)]">
            {isAr ? item.nameAR : item.name}
          </h3>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-muted">
            {isAr ? item.makerAR : item.maker} · {item.location}
          </p>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted">
          {isAr ? item.descriptionAR : item.description}
        </p>

        {/* Pricing block */}
        <div className="mt-auto rounded-2xl border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted">{labels.currentBidLabel}</p>
              <p className="mt-1 font-display text-xl font-semibold text-[var(--text)]">
                {formatCurrency(item.currentBid)}
              </p>
            </div>
            <div className="text-right rtl:text-left">
              <p className="text-[10px] uppercase tracking-[0.25em] text-muted">{labels.remainingLabel}</p>
              <p className="mt-1 font-mono text-sm text-gold">{countdown}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 border-t border-[var(--border)] pt-3">
            <span className="text-xs text-muted">{item.bids} {labels.bidsLabel}</span>
            <span className="flex-1" />
            <span className="text-xs text-muted">
              {isAr ? 'اشتر الآن' : 'Buy now'}: {formatCurrency(item.buyNow)}
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onInterest}
            className="rounded-full bg-gold px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-black transition-all duration-200 hover:bg-[var(--gold-bright)] hover:shadow-[0_0_30px_rgba(201,168,76,0.4)]"
          >
            {labels.placeBid}
          </button>
          <button
            type="button"
            onClick={onInterest}
            className="rounded-full border border-[var(--border)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text)] transition-all duration-200 hover:border-gold/50 hover:bg-[rgba(255,255,255,0.04)]"
          >
            {labels.buyNow}
          </button>
        </div>

        {/* Token */}
        <p className="text-center font-mono text-[10px] tracking-[0.15em] text-muted/45">
          ◆ {item.tokenId} · Polygon
        </p>
      </div>
    </motion.article>
  );
}
