'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/Button';
import { cn, getLocalizedField, normalizeSearch } from '@/lib/utils';
import type { Product } from '@/types/product';
import { ChevronDown, Search } from 'lucide-react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

interface Category {
  id: number;
  nameEn: string;
  nameAr: string;
  slug: string;
}

const PAGE_SIZE = 24;

const effectivePrice = (p: Product) =>
  parseFloat(p.isOnSale && p.discountPrice ? p.discountPrice : p.price);

export function ProductsPageClient({
  products,
  categories,
  selectedCategory,
}: {
  products: Product[];
  categories: Category[];
  selectedCategory: string;
}) {
  const t = useTranslations('products');
  const ct = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';

  const [query, setQuery] = useState(urlQuery);
  const [sort, setSort] = useState('newest');
  const [visible, setVisible] = useState(PAGE_SIZE);
  const lastWritten = useRef(urlQuery);

  // Follow searches made from the header, but ignore our own URL updates.
  useEffect(() => {
    if (urlQuery === lastWritten.current) return;
    lastWritten.current = urlQuery;
    setQuery(urlQuery);
  }, [urlQuery]);

  // Keep the URL shareable without a navigation per keystroke.
  useEffect(() => {
    const next = query.trim();
    if (next === lastWritten.current) return;
    const timer = setTimeout(() => {
      lastWritten.current = next;
      const params = new URLSearchParams(window.location.search);
      if (next) params.set('q', next);
      else params.delete('q');
      const search = params.toString();
      window.history.replaceState(null, '', search ? `${pathname}?${search}` : pathname);
    }, 400);
    return () => clearTimeout(timer);
  }, [query, pathname]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, sort, selectedCategory]);

  const goTo = (slug: string, nextQuery: string) => {
    const params = new URLSearchParams();
    if (slug) params.set('category', slug);
    if (nextQuery) params.set('q', nextQuery);
    lastWritten.current = nextQuery;
    const search = params.toString();
    router.push(search ? `${pathname}?${search}` : pathname, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const category = categories.find((c) => c.slug === selectedCategory);
    const words = normalizeSearch(query).split(/\s+/).filter(Boolean);

    const filtered = products.filter((p) => {
      if (category && p.categoryId !== category.id) return false;
      if (words.length === 0) return true;
      const haystack = normalizeSearch(
        [p.nameEn, p.nameAr, p.descriptionEn, p.descriptionAr].filter(Boolean).join(' ')
      );
      return words.every((word) => haystack.includes(word));
    });

    switch (sort) {
      case 'price-low':
        return filtered.sort((a, b) => effectivePrice(a) - effectivePrice(b));
      case 'price-high':
        return filtered.sort((a, b) => effectivePrice(b) - effectivePrice(a));
      default:
        return filtered.sort((a, b) => b.id - a.id);
    }
  }, [products, sort, selectedCategory, categories, query]);

  const chips = [
    { slug: '', label: ct('all') },
    ...categories.map((c) => ({ slug: c.slug, label: getLocalizedField(c, 'name', locale) })),
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-20">
      <h1 className="text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-white">{t('title')}</h1>
      <p className="mt-3 text-neutral-600 dark:text-neutral-400">{t('subtitle')}</p>

      <div className="mt-8 flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 py-1 sm:-mx-1 sm:px-1">
          {chips.map((chip) => {
            const active = selectedCategory === chip.slug;
            return (
              <button
                key={chip.slug || 'all'}
                type="button"
                onClick={() => goTo(chip.slug, query.trim())}
                aria-pressed={active}
                className={cn(
                  'h-10 px-5 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                  active
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-primary-100 dark:hover:bg-primary-900'
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 lg:ms-auto">
          <div className="relative sm:flex-1 lg:w-64">
            <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ct('searchPlaceholder')}
              aria-label={ct('searchPlaceholder')}
              className="w-full h-11 ps-10 pe-4 rounded-full border border-neutral-300 dark:border-neutral-700 bg-transparent text-base sm:text-sm text-neutral-900 dark:text-white placeholder:text-neutral-500 dark:placeholder:text-neutral-400"
            />
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label={t('sortBy')}
              className="w-full h-11 ps-4 pe-10 appearance-none rounded-full border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-base sm:text-sm text-neutral-800 dark:text-neutral-200 cursor-pointer"
            >
              <option value="newest">{t('sortNewest')}</option>
              <option value="price-low">{t('sortPriceLow')}</option>
              <option value="price-high">{t('sortPriceHigh')}</option>
            </select>
            <ChevronDown className="absolute end-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <>
          <p aria-live="polite" className="mt-8 text-sm text-neutral-600 dark:text-neutral-400">
            {t('productCount', { count: filteredProducts.length })}
          </p>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10">
            {filteredProducts.slice(0, visible).map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
          {visible < filteredProducts.length && (
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg" onClick={() => setVisible(visible + PAGE_SIZE)}>
                {t('showMore')}
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="py-24 text-center">
          <h2 className="text-xl font-medium text-neutral-900 dark:text-white">{t('noProducts')}</h2>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => {
              setQuery('');
              goTo('', '');
            }}
          >
            {t('clearFilters')}
          </Button>
        </div>
      )}
    </div>
  );
}
