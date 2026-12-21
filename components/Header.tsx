'use client';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { Globe } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Header() {
  const { t, i18n, ready } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const changeLanguage = (lng: string) => i18n.changeLanguage(lng);
  const lang = mounted ? i18n.language : 'en';

  return (
    <header className="sticky top-0 z-50 no-print backdrop-blur-md border-b" style={{ borderColor: 'var(--border)', background: 'color-mix(in srgb, var(--surface) 80%, transparent)' }}>
      <nav className="container mx-auto max-w-5xl flex justify-between items-center px-4 md:px-6 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white text-sm font-extrabold" style={{ background: 'linear-gradient(120deg, var(--brand), var(--brand-2))' }}>
            KJ
          </span>
          <span className="gradient-text">Diroil James</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-5 text-sm font-medium">
          <Link href="/" className="hover:opacity-70 transition-opacity">{mounted && ready ? t('home') : 'Home'}</Link>
          <Link href="/cv" className="hover:opacity-70 transition-opacity">{mounted && ready ? t('cv') : 'CV'}</Link>

          <div className="flex items-center gap-1.5">
            <Globe size={16} className="muted" />
            <button
              onClick={() => changeLanguage('en')}
              className={`px-1 transition-colors ${lang === 'en' ? 'font-bold' : 'muted'}`}
              style={lang === 'en' ? { color: 'var(--brand)' } : undefined}
            >
              EN
            </button>
            <span className="muted">/</span>
            <button
              onClick={() => changeLanguage('fr')}
              className={`px-1 transition-colors ${lang === 'fr' ? 'font-bold' : 'muted'}`}
              style={lang === 'fr' ? { color: 'var(--brand)' } : undefined}
            >
              FR
            </button>
          </div>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
