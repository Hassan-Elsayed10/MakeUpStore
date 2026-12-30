'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { buttonStyles } from '@/components/ui/Button';
import { ProductCard } from '@/components/products/ProductCard';
import { Snowfall } from '@/components/season/Snowfall';
import type { Product } from '@/types/product';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

const arrowButton =
  'w-11 h-11 hidden sm:flex items-center justify-center rounded-full border border-primary-400 text-white hover:bg-primary-700 transition-colors';

export function Offers({ products }: { products: Product[] }) {
  const t = useTranslations('home');
  const ct = useTranslations('common');
  const locale = useLocale();
  const railRef = useRef<HTMLDivElement>(null);

  const scroll = (step: 1 | -1) => {
    const direction = locale === 'ar' ? -step : step;
    railRef.current?.scrollBy({ left: direction * 600, behavior: 'smooth' });
  };

  return (
    <section className="relative py-16 lg:py-24 bg-primary-800 text-white overflow-hidden">
      <Snowfall />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl lg:text-4xl font-semibold">{t('specialOffers')}</h2>
          <p className="mt-2 text-primary-100">{t('offersSubtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label={ct('previous')} className={arrowButton}>
            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={ct('next')} className={arrowButton}>
            <ChevronRight className="w-5 h-5 rtl:rotate-180" />
          </button>
          <Link href="/offers" className={buttonStyles('accent', 'md', 'sm:ms-2')}>
            {ct('viewAll')}
          </Link>
        </div>
      </div>

      <div
        ref={railRef}
        className="relative mt-10 flex gap-4 lg:gap-6 overflow-x-auto scrollbar-hide snap-x scroll-px-4 sm:scroll-px-6 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] pb-2"
      >
        {products.map((product) => (
          <div key={product.id} className="w-[44vw] max-w-[13rem] sm:w-64 sm:max-w-none shrink-0 snap-start">
            <ProductCard product={product} locale={locale} onDark />
          </div>
        ))}
      </div>
    </section>
  );
}
