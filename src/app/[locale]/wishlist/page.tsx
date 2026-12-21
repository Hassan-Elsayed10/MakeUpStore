'use client';

import { useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useWishlist } from '@/providers/WishlistProvider';
import { useCart } from '@/providers/CartProvider';
import { useFeatureFlags } from '@/providers/FeatureFlagsProvider';
import { useToast } from '@/providers/ToastProvider';
import { Button, buttonStyles } from '@/components/ui/Button';
import { formatPrice, getProductSlug } from '@/lib/utils';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';

export default function WishlistPage() {
  const t = useTranslations('wishlist');
  const ct = useTranslations('common');
  const pt = useTranslations('products');
  const locale = useLocale();
  const { items, removeItem, updatePrice } = useWishlist();
  const { addItem } = useCart();
  const { cartEnabled } = useFeatureFlags();
  const { showToast } = useToast();

  // Saved prices go stale when a sale starts or ends, so refresh them on each visit.
  const productIds = items.map((item) => item.productId).join(',');
  useEffect(() => {
    if (!productIds) return;
    productIds.split(',').forEach(async (id) => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) return;
        const { product } = await res.json();
        const price = product.isOnSale && product.discountPrice ? product.discountPrice : product.price;
        updatePrice(product.id, parseFloat(price));
      } catch {
        // Keep the saved price if the refresh fails
      }
    });
  }, [productIds, updatePrice]);

  const handleAddToCart = (item: typeof items[0]) => {
    addItem({
      productId: item.productId,
      nameEn: item.nameEn,
      nameAr: item.nameAr,
      price: item.price,
      image: item.image,
    });
    showToast(pt('addedToCart'));
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
        <span className="inline-flex w-20 h-20 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-200">
          <Heart className="w-8 h-8" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 text-3xl font-semibold text-neutral-900 dark:text-white">{t('empty')}</h1>
        <p className="mt-3 text-neutral-600 dark:text-neutral-400">{t('emptyMessage')}</p>
        <Link href="/products" className={buttonStyles('primary', 'lg', 'mt-8')}>
          {ct('continueShopping')}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-20">
      <h1 className="text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-white">{t('title')}</h1>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 lg:gap-x-6">
        {items.map((item) => {
          const name = locale === 'ar' ? item.nameAr : item.nameEn;
          return (
            <article key={item.productId} className="flex flex-col">
              <Link href={`/products/${getProductSlug(name)}`} className="group block">
                <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag className="w-10 h-10 text-neutral-300 dark:text-neutral-600" />
                    </div>
                  )}
                </div>
                <h2 className="mt-3 text-sm font-medium leading-snug line-clamp-2 text-neutral-900 dark:text-white">{name}</h2>
              </Link>
              <p className="mt-1.5 mb-3 font-semibold text-primary-600 dark:text-primary-300">
                {formatPrice(item.price, locale)}
              </p>
              <div className="mt-auto flex gap-1">
                {cartEnabled && (
                  <Button size="sm" onClick={() => handleAddToCart(item)} className="flex-1 px-2 min-h-10">
                    {ct('addToCart')}
                  </Button>
                )}
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  aria-label={`${ct('removeFromWishlist')}: ${name}`}
                  className="w-10 h-10 shrink-0 flex items-center justify-center rounded-full text-neutral-600 dark:text-neutral-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950 dark:hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
