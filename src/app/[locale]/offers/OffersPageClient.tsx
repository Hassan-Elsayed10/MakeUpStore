'use client';

import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { buttonStyles } from '@/components/ui/Button';
import { ProductCard } from '@/components/products/ProductCard';
import type { Product } from '@/types/product';

export function OffersPageClient({ products }: { products: Product[] }) {
  const t = useTranslations('home');
  const ct = useTranslations('common');
  const locale = useLocale();

  return (
    <>
      <section className="relative bg-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24 lg:py-32">
          <div className="md:w-1/2 md:pe-10">
            <h1 className="text-4xl lg:text-6xl font-semibold leading-tight rtl:leading-snug">{t('specialOffers')}</h1>
            <p className="mt-4 text-lg text-primary-100">{t('offersSubtitle')}</p>
          </div>
        </div>
          <div className="relative h-56 md:absolute md:inset-y-0 md:end-0 md:h-auto md:w-1/2">
            <Image
              src="/images/lipstick.jpg"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-[50%_22%]"
            />
          </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-neutral-600 dark:text-neutral-400">{ct('noResults')}</p>
            <Link href="/products" className={buttonStyles('primary', 'md', 'mt-6')}>
              {ct('continueShopping')}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
