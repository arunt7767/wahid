type Translations = {
  nav: string[];
  [key: string]: string | string[];
};

type FooterProps = {
  lang: 'ar' | 'en';
  strings: Translations;
};

export default function Footer({ lang, strings }: FooterProps) {
  const isEn = lang === 'en';

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <p className="font-display text-2xl font-semibold text-gold">وَاحِد</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.5em] text-muted">WĀHID</p>
            <p className="mt-5 text-sm leading-relaxed text-muted">{strings.footerCopy}</p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-gold">
                {isEn ? 'Platform' : 'المنصة'}
              </p>
              <div className="space-y-3">
                {(strings.nav as string[]).map((item) => (
                  <a key={item} href="#" className="block text-sm text-muted transition-colors duration-200 hover:text-[var(--text)]">
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-gold">{strings.footerTitle}</p>
              <div className="space-y-3">
                <a href="mailto:hello@wahid.ae" className="block text-sm text-muted transition-colors duration-200 hover:text-[var(--text)]">
                  hello@wahid.ae
                </a>
                {['Instagram', 'X (Twitter)', 'LinkedIn'].map((s) => (
                  <a key={s} href="#" className="block text-sm text-muted transition-colors duration-200 hover:text-[var(--text)]">{s}</a>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-gold">
                {isEn ? 'Legal' : 'القانوني'}
              </p>
              <div className="space-y-3">
                {[
                  [isEn ? 'Privacy' : 'الخصوصية', '#'],
                  [isEn ? 'Terms' : 'الشروط', '#'],
                  [isEn ? 'Provenance Policy' : 'سياسة الأصل', '#']
                ].map(([label, href]) => (
                  <a key={label} href={href} className="block text-sm text-muted transition-colors duration-200 hover:text-[var(--text)]">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-2 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted/50">
            © 2026 WĀHID. {isEn ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-gold/45">
            One of one. Always.
          </p>
        </div>
      </div>
    </footer>
  );
}
