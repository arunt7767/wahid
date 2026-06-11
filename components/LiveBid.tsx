'use client';

type TranslationStrings = {
  nav: string[];
  [key: string]: string | string[];
};

type LiveBidProps = {
  items: Array<{
    id: string;
    name: string;
    nameAR: string;
    currentBid: number;
    bids: number;
    flash?: boolean;
  }>;
  currency: string;
  countdown: string[];
  lang: 'ar' | 'en';
  labels: TranslationStrings;
  onInterest: (item: any) => void;
};

function formatCurrency(value: number) {
  return `AED ${value.toLocaleString()}`;
}

export default function LiveBid({ items, countdown, lang, labels, onInterest }: LiveBidProps) {
  return (
    <section className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]">
      {/* Top gold line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.4em] text-gold">{labels.liveTitle}</span>
          </div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
            {items.length} {lang === 'ar' ? 'قطع نشطة' : 'items live'}
          </p>
        </div>

        {/* Ticker strip */}
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border)]">
          <div className="flex animate-marquee gap-0">
            {[...items, ...items].map((item, index) => (
              <button
                key={`${item.id}-${index}`}
                type="button"
                onClick={() => onInterest(item)}
                className={`group flex min-w-[280px] flex-col gap-4 border-r border-[var(--border)] px-6 py-5 text-left transition-all duration-300 hover:bg-[rgba(201,168,76,0.05)] focus:outline-none ${item.flash ? 'bid-flash' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                      #{item.id} · Live
                    </p>
                    <p className="mt-1.5 text-sm font-medium leading-tight text-[var(--text)]">
                      {lang === 'ar' ? item.nameAR : item.name}
                    </p>
                  </div>
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-colors group-hover:border-gold/40">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="text-muted transition-colors group-hover:text-gold">
                      <path d="M1.5 4.5h6M4.5 1.5l3 3-3 3" />
                    </svg>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] text-muted">{labels.currentBidLabel}</p>
                    <p className="font-display text-lg font-semibold text-[var(--text)]">
                      {formatCurrency(item.currentBid)}
                    </p>
                  </div>
                  <div className="text-right rtl:text-left">
                    <p className="text-[10px] text-muted">{labels.bidsLabel}</p>
                    <p className="font-mono text-sm text-gold">{item.bids}</p>
                  </div>
                </div>

                <p className="font-mono text-[11px] text-gold/60">
                  {countdown[index % items.length]}
                </p>
              </button>
            ))}
          </div>

          {/* Edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--surface)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--surface)] to-transparent" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
    </section>
  );
}
