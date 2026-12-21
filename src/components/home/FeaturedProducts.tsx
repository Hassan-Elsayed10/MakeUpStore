import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { buttonStyles } from '@/components/ui/Button';
import { ProductCard } from '@/components/products/ProductCard';
import type { Product } from '@/types/product';

export function FeaturedProducts({ products }: { products: Product[] }) {
  const t = useTranslations('home');
  const ct = useTranslations('common');
  const locale = useLocale();

  return (
    <section className="pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl lg:text-4xl font-semibold text-neutral-900 dark:text-white">{t('featuredProducts')}</h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">{t('featuredSubtitle')}</p>
          </div>
          <Link href="/products" className={buttonStyles('outline')}>
            {ct('viewAll')}
          </Link>
        </div>

        <div className="mt-8 lg:mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
