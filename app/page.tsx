'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import BrandOnboarding from '../components/BrandOnboarding';
import Footer from '../components/Footer';
import InterestModal from '../components/InterestModal';
import ItemCard from '../components/ItemCard';
import LiveBid from '../components/LiveBid';
import MakerStory from '../components/MakerStory';
import MembershipTier from '../components/MembershipTier';
import Navbar from '../components/Navbar';
import ProvenanceChain from '../components/ProvenanceChain';
import Statement from '../components/Statement';

type TranslationStrings = {
  nav: string[];
  [key: string]: string | string[];
};

const TRANSLATIONS: Record<'ar' | 'en', TranslationStrings> = {
  ar: {
    nav: ['المجموعة', 'الصناع', 'الأصل', 'الفلسفة'],
    heroTitle: 'العالم الوحيد.',
    heroSubtitle: 'كل قطعة في WĀHID فريدة. موثقة على السلسلة. ولدت في الإمارات.',
    heroCta: 'استكشف المجموعة',
    liveTitle: 'مزاد مباشر',
    liveSubtitle: 'عروض سعرية متحركة على الأشياء الفريدة.',
    itemsTitle: 'تصميم فريد. قصة واحدة.',
    collectionSubtitle: 'ثلاث قطع. ثلاث عوالم. كل منها فريد.',
    provenanceTitle: 'سلسلة الأصل',
    provenanceSubtitle: 'كل قطعة تحمل سلسلة حقيقة دائمة.',
    makersTitle: 'الصناع',
    makersSubtitle: 'هؤلاء الذين صنعوا الوحيد.',
    statementTitle: 'الوحيد. المثبت. الدائم. لك.',
    membershipBadge: 'عضوية المؤسسين',
    membershipTitle: 'دائرة المؤسسين',
    membershipSubtitle: 'وصول موثق إلى أندر الأشياء الفريدة في العالم. للمشترين الذين يعرفون الفارق.',
    membershipPrice: 'AED 25,000 / سنة',
    membershipNote: 'مقتصر على 200 عضو مؤسس.',
    membershipCta: 'التقدم للعضوية',
    brandBadge: 'شراكة العلامة التجارية',
    brandTitle: 'شارك مع WĀHID',
    brandSubtitle: 'اعرض حصريتك. تواصل مع الغرفة الوحيدة التي تُباع فيها.',
    brandCta: 'التقدم للشراكة',
    footerTitle: 'تواصل',
    footerCopy: 'دبي، الإمارات العربية المتحدة · WĀHID',
    changeLanguage: 'English',
    themeLabel: 'تغيير المظهر',
    placeBid: 'قدم عرضًا',
    buyNow: 'اشتر الآن',
    currentBidLabel: 'أعلى عرض',
    bidsLabel: 'عروض',
    remainingLabel: 'متبقي',
    itemInterest: 'أبدى اهتمامه بـ',
    reserveButton: 'حفظ مقعدي',
    formName: 'الاسم',
    formEmail: 'البريد الإلكتروني',
    formNote: 'ما الذي لفت انتباهك؟ (اختياري)',
    thankYou: 'مكانك محفوظ.',
    thankYouSubtitle: 'سنتواصل معك شخصيًا. حتى ذلك الحين — هناك واحد فقط.'
  },
  en: {
    nav: ['Collection', 'Makers', 'Provenance', 'Philosophy'],
    heroTitle: "The World's Only.",
    heroSubtitle: 'Every item on WĀHID exists once. Proven on-chain. Born in the Emirates.',
    heroCta: 'Enter the Collection',
    liveTitle: 'Live Auction',
    liveSubtitle: 'A moving bid strip for one-of-one treasures.',
    itemsTitle: 'One-of-one design. One story.',
    collectionSubtitle: 'Three items. Three worlds. One of each.',
    provenanceTitle: 'Living Provenance',
    provenanceSubtitle: 'Every piece carries an unbroken chain of truth.',
    makersTitle: 'Makers',
    makersSubtitle: 'Those who made the only one.',
    statementTitle: 'The only one. Provable. Permanent. Yours.',
    membershipBadge: 'Founding Membership',
    membershipTitle: 'The Founding Circle',
    membershipSubtitle: 'Verified access to the world\'s rarest one-of-one objects. For buyers who understand the difference.',
    membershipPrice: 'AED 25,000 / year',
    membershipNote: 'Limited to 200 founding members.',
    membershipCta: 'Apply for Membership',
    brandBadge: 'Brand Partnership',
    brandTitle: 'Partner with WĀHID',
    brandSubtitle: 'List your exclusive. Reach the only room where they are sold.',
    brandCta: 'Apply to Partner',
    footerTitle: 'Connect',
    footerCopy: 'Dubai, UAE · WĀHID',
    changeLanguage: 'العربية',
    themeLabel: 'Theme',
    placeBid: 'Place Bid',
    buyNow: 'Buy Now',
    currentBidLabel: 'Current Bid',
    bidsLabel: 'Bids',
    remainingLabel: 'Remaining',
    itemInterest: 'Interested in',
    reserveButton: 'Reserve My Place',
    formName: 'Name',
    formEmail: 'Email',
    formNote: 'What caught your eye? (optional)',
    thankYou: 'Your place is reserved.',
    thankYouSubtitle: 'We will reach out personally. Until then — there is only one.'
  }
};

const ITEMS = [
  {
    id: '001',
    name: 'Vessel of Silence',
    nameAR: 'وعاء الصمت',
    category: 'CERAMIC ART',
    categoryAR: 'فن خزفي',
    maker: 'Latifa Al Rashid',
    makerAR: 'لطيفة الراشد',
    location: 'Abu Dhabi, UAE',
    description: 'Hand-thrown in black stoneware over 40 days. Fired once. No glaze. The surface is the story.',
    descriptionAR: 'مصنوع يدويًا من الحجر الأسود على مدار 40 يومًا. أُُشعل مرة واحدة. لا يوجد طلاء. السطح هو القصة.',
    currentBid: 48000,
    buyNow: 95000,
    bids: 7,
    endsIn: 13400,
    tokenId: '0x7f3a...c91e',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    currency: 'AED'
  },
  {
    id: '002',
    name: 'The Blade of the Last Falconer',
    nameAR: 'نصل الصقّار الأخير',
    category: 'HERITAGE ARTEFACT',
    categoryAR: 'قطعة تراثية',
    maker: 'Hamdan Craft House',
    makerAR: 'بيت حمدان للحرف',
    location: 'Ras Al Khaimah, UAE',
    description: 'A ceremonial khanjar commissioned once, by one family, in 1962. This is its first public sale.',
    descriptionAR: 'خنجر احتفالي مُفوض مرة واحدة لعائلة واحدة في 1962. هذه هي أول عملية بيع علنية له.',
    currentBid: 220000,
    buyNow: 450000,
    bids: 23,
    endsIn: 4064,
    tokenId: '0x3b8c...f20a',
    image: 'https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=1200&q=80',
    currency: 'AED'
  },
  {
    id: '003',
    name: 'First Light — Emirate Dawn',
    nameAR: 'نور الصباح — فجر الإمارة',
    category: 'PHOTOGRAPHY',
    categoryAR: 'تصوير فوتوغرافي',
    maker: 'Mariam Yusuf',
    makerAR: 'مريم يوسف',
    location: 'Dubai, UAE',
    description: 'Shot on large format film at the exact moment Dubai Frame cast its first sunrise shadow. One print made.',
    descriptionAR: 'التقطت على فيلم كبير الحجم في اللحظة التي ألقى فيها دبي فريم أول ظل للشمس. طباعة واحدة فقط.',
    currentBid: 32000,
    buyNow: 65000,
    bids: 4,
    endsIn: 21300,
    tokenId: '0xa12d...88bc',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    currency: 'AED'
  }
];

function formatCountdown(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}


export default function HomePage() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [items, setItems] = useState(() =>
    ITEMS.map((item) => ({
      ...item,
      currentBid: item.currentBid,
      bids: item.bids,
      flash: false,
      bidHistory: [
        {
          amount: item.currentBid,
          wallet: '0x8f3a...b2c4',
          timestamp: 'Just now'
        }
      ]
    }))
  );
  const [modalItem, setModalItem] = useState<typeof items[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const strings: TranslationStrings = TRANSLATIONS[lang];

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    const schedule = () => {
      const delay = 8000 + Math.random() * 10000;
      window.setTimeout(() => {
        if (!active) return;
        setItems((prev) => {
          const index = Math.floor(Math.random() * prev.length);
          const item = prev[index];
          const increment = Math.max(800, Math.round(item.currentBid * (0.02 + Math.random() * 0.06)));
          const newBid = item.currentBid + increment;
          const updated = prev.map((current, idx) => {
            if (idx !== index) return current;
            return {
              ...current,
              currentBid: newBid,
              bids: current.bids + 1,
              flash: true,
              bidHistory: [
                {
                  amount: newBid,
                  wallet: `0x${Math.random().toString(16).slice(2, 6)}...${Math.random().toString(16).slice(2, 6)}`,
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                },
                ...current.bidHistory
              ].slice(0, 8)
            };
          });
          return updated;
        });
        window.setTimeout(() => {
          setItems((prev) => prev.map((item) => (item.flash ? { ...item, flash: false } : item)));
        }, 1400);
        schedule();
      }, delay);
    };
    schedule();
    return () => {
      active = false;
    };
  }, []);

  const [timestamp, setTimestamp] = useState(Date.now());
  useEffect(() => {
    const interval = window.setInterval(() => setTimestamp(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdowns = useMemo(
    () =>
      items.map((item) => {
        const remaining = Math.max(0, item.endsIn - Math.floor((Date.now() - timestamp) / 1000));
        return formatCountdown(remaining);
      }),
    [items, timestamp]
  );

  const handleInterest = (item: typeof items[0]) => {
    setModalItem(item);
    setModalOpen(true);
  };

  return (
    <main dir={lang === 'ar' ? 'rtl' : 'ltr'} className={lang === 'ar' ? 'font-arabic' : undefined}>
      <Navbar
        lang={lang}
        labels={strings}
        onLanguageToggle={() => setLang(lang === 'ar' ? 'en' : 'ar')}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pt-28 pb-20 md:px-12 md:pt-36">
        {/* Giant background watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none opacity-[0.04]" aria-hidden>
          <span className="font-display text-[clamp(8rem,26vw,26rem)] font-semibold leading-none text-[var(--text)] whitespace-nowrap">
            وَاحِد
          </span>
        </div>

        {/* Radial top glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(201,168,76,0.09),transparent)]" />

        <div className="relative mx-auto w-full max-w-7xl">
          <div className={`max-w-4xl ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-[11px] uppercase tracking-[0.5em] text-gold"
            >
              وَاحِد · WĀHID
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease: [0.25, 0.1, 0.25, 1] }}
              className="mt-6 font-display font-semibold leading-[0.92] text-[var(--text)] text-[clamp(3.5rem,8vw,7rem)]"
            >
              {strings.heroTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {strings.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#collection"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-black transition-all duration-200 hover:bg-[var(--gold-bright)] hover:shadow-[0_0_40px_rgba(201,168,76,0.4)]"
              >
                {strings.heroCta}
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 6.5h11M6.5 1l5.5 5.5-5.5 5.5" />
                </svg>
              </a>
              <a
                href="#provenance"
                className="text-sm text-muted underline underline-offset-4 decoration-muted/30 transition-colors hover:text-[var(--text)] hover:decoration-gold/60"
              >
                {lang === 'ar' ? 'كيف يعمل' : 'How it works'}
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-16 flex flex-wrap gap-10 border-t border-[var(--border)] pt-8"
            >
              {[
                { value: '3',       label: lang === 'ar' ? 'قطع فريدة'   : 'One-of-one works' },
                { value: 'AED 2.9M', label: lang === 'ar' ? 'قيمة موثقة' : 'Verified value'   },
                { value: '100%',    label: lang === 'ar' ? 'على السلسلة' : 'On-chain proven'  },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <p className="font-display text-[1.75rem] font-semibold text-[var(--text)]">{stat.value}</p>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="absolute bottom-0 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
            aria-hidden
          >
            <span className="text-[9px] uppercase tracking-[0.4em] text-muted/40">Scroll</span>
            <div className="h-8 w-px bg-gradient-to-b from-muted/25 to-transparent" />
          </motion.div>
        </div>
      </section>

      <LiveBid items={items} currency={items[0]?.currency} lang={lang} labels={strings} onInterest={handleInterest} countdown={countdowns} />

      {/* ── Collection ───────────────────────────────────────────────────── */}
      <section id="collection" className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-14 max-w-2xl"
          >
            <p className="text-[11px] uppercase tracking-[0.45em] text-gold">{strings.itemsTitle}</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-[var(--text)]">
              {strings.collectionSubtitle}
            </h2>
          </motion.div>
          <div className="grid gap-7 lg:grid-cols-3">
            {items.map((item, index) => (
              <ItemCard
                key={item.id}
                item={item}
                lang={lang}
                countdown={countdowns[index]}
                labels={strings}
                onInterest={() => handleInterest(item)}
              />
            ))}
          </div>
        </div>
      </section>

      <ProvenanceChain lang={lang} strings={strings} />
      <MakerStory lang={lang} strings={strings} />
      <MembershipTier
        lang={lang}
        strings={strings}
        onApply={() => {
          setModalItem({ id: 'MEM', name: 'Founding Membership', nameAR: 'عضوية المؤسسين', flash: false } as any);
          setModalOpen(true);
        }}
      />
      <BrandOnboarding lang={lang} strings={strings} />
      <Statement lang={lang} strings={strings} />
      <Footer lang={lang} strings={strings} />

      <AnimatePresence>
        {modalOpen && modalItem && (
          <InterestModal
            item={modalItem}
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            lang={lang}
            strings={strings}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
