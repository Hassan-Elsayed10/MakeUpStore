import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { getLocalizedField } from '@/lib/utils';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface Category {
  id: number;
  nameEn: string;
  nameAr: string;
  slug: string;
  image: string | null;
}

export function Categories({ categories }: { categories: Category[] }) {
  const t = useTranslations('home');
  const locale = useLocale();

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-semibold text-neutral-900 dark:text-white">{t('shopByCategory')}</h2>

        <div className="mt-8 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.slug}`} className="group block">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-primary-100 dark:bg-primary-900">
                {category.image && (
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <span className="mt-4 flex items-center justify-between gap-2 text-lg font-medium text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-300 transition-colors">
                {getLocalizedField(category, 'name', locale)}
                <ArrowRight className="w-5 h-5 shrink-0 rtl:rotate-180" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
