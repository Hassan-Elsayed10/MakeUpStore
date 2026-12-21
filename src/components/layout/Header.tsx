'use client';

import { FormEvent, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { useCart } from '@/providers/CartProvider';
import { useFeatureFlags } from '@/providers/FeatureFlagsProvider';
import { cn, WHATSAPP_NUMBER } from '@/lib/utils';
import { ShoppingBag, Heart, Menu, X, Search } from 'lucide-react';

const iconButton =
  'relative w-10 h-10 inline-flex items-center justify-center rounded-full text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors';

function SearchForm({ className, onDone }: { className?: string; onDone?: () => void }) {
  const t = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const query = String(new FormData(form).get('q') || '').trim();
    router.push(query ? `/products?q=${encodeURIComponent(query)}` : '/products');
    form.reset();
    onDone?.();
  };

  return (
    <form role="search" action={`/${locale}/products`} onSubmit={handleSubmit} className={cn('relative', className)}>
      <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
      <input
        type="search"
        name="q"
        placeholder={t('searchPlaceholder')}
        aria-label={t('searchPlaceholder')}
        className="w-full h-10 ps-10 pe-4 rounded-full bg-neutral-100 dark:bg-neutral-800 text-base lg:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400"
      />
    </form>
  );
}

export function Header() {
  const t = useTranslations('common');
  const { totalItems } = useCart();
  const { cartEnabled } = useFeatureFlags();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/' as const, label: t('home') },
    { href: '/products' as const, label: t('products') },
    { href: '/offers' as const, label: t('offers') },
    { href: '/about' as const, label: t('about') },
  ];
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <div className="bg-primary-800 text-primary-50 text-[11px] sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex items-center justify-between gap-4">
          <p>{t('wholesaleNote')}</p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 shrink-0 text-pistachio-300 hover:text-pistachio-200 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            {t('orderOnWhatsapp')}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 lg:gap-8 h-16 lg:h-20">
            <Link href="/" className="shrink-0" aria-label={t('home')}>
              <img
                src="/logo.png"
                alt="الْمُلْكُ للهِ"
                width={1408}
                height={768}
                className="h-14 lg:h-[4.5rem] w-auto mix-blend-multiply dark:hidden"
              />
              <img
                src="/black.jpeg"
                alt="الْمُلْكُ للهِ"
                width={1408}
                height={768}
                className="h-14 lg:h-[4.5rem] w-auto mix-blend-screen hidden dark:block"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                    isActive(link.href)
                      ? 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-100'
                      : 'text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-300'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* The product list has its own search field */}
            {pathname !== '/products' && <SearchForm className="hidden lg:block flex-1 max-w-sm ms-auto" />}

            <div className="flex items-center gap-0.5 ms-auto">
              <div className="hidden lg:flex items-center">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
              <Link href="/wishlist" className={iconButton} aria-label={t('wishlist')}>
                <Heart className="w-5 h-5" />
              </Link>
              {cartEnabled && (
                <Link href="/cart" className={iconButton} aria-label={`${t('cart')} (${totalItems})`}>
                  <ShoppingBag className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute top-0 end-0 min-w-[1.125rem] h-[1.125rem] px-1 bg-primary-600 text-white text-[11px] font-semibold rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Link>
              )}
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className={cn(iconButton, 'lg:hidden')}
                aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="lg:hidden pb-5 animate-slide-down">
              <SearchForm className="mb-3" onDone={() => setMenuOpen(false)} />
              <nav>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={cn(
                      'block px-4 py-3 rounded-xl text-base font-medium',
                      isActive(link.href)
                        ? 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-100'
                        : 'text-neutral-800 dark:text-neutral-200'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
