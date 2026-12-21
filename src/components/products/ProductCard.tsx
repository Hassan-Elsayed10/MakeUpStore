'use client';

import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { cn, getLocalizedField, formatPrice, getProductSlug } from '@/lib/utils';
import { useCart } from '@/providers/CartProvider';
import { useWishlist } from '@/providers/WishlistProvider';
import { useFeatureFlags } from '@/providers/FeatureFlagsProvider';
import { useToast } from '@/providers/ToastProvider';
import type { Product } from '@/types/product';
import { ShoppingBag, Heart } from 'lucide-react';

/** `onDark` is for cards placed on a wine-coloured section. */
export function ProductCard({
  product,
  locale,
  onDark = false,
}: {
  product: Product;
  locale: string;
  onDark?: boolean;
}) {
  const t = useTranslations('common');
  const pt = useTranslations('products');
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { cartEnabled } = useFeatureFlags();
  const { showToast } = useToast();

  const name = getLocalizedField(product, 'name', locale);
  const inWishlist = isInWishlist(product.id);
  const salePrice = product.isOnSale && product.discountPrice ? product.discountPrice : null;

  const handleAddToCart = () => {
    if (product.outOfStock) return;
    addItem({
      productId: product.id,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      price: parseFloat(salePrice ?? product.price),
      image: product.image,
    });
    showToast(pt('addedToCart'));
  };

  const handleToggleWishlist = () => {
    toggleItem({
      productId: product.id,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      price: parseFloat(salePrice ?? product.price),
      image: product.image,
    });
    showToast(inWishlist ? t('removeFromWishlist') : pt('addedToWishlist'));
  };

  return (
    // The product link stretches over the whole card; the buttons sit above it.
    <article className="group relative">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
        {product.image ? (
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className={cn(
              'w-full h-full object-cover transition-transform duration-500 group-hover:scale-105',
              product.outOfStock && 'opacity-40 grayscale'
            )}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ShoppingBag className="w-10 h-10 text-neutral-300 dark:text-neutral-600" />
          </div>
        )}

        {product.outOfStock ? (
          <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-neutral-900 text-white text-xs font-medium">
            {t('outOfStock')}
          </span>
        ) : (
          salePrice && (
            <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-pistachio-300 text-primary-900 text-xs font-semibold">
              {Math.round((1 - parseFloat(salePrice) / parseFloat(product.price)) * 100)}% {t('off')}
            </span>
          )
        )}
      </div>

      <button
        type="button"
        onClick={handleToggleWishlist}
        aria-pressed={inWishlist}
        aria-label={`${inWishlist ? t('removeFromWishlist') : t('addToWishlist')}: ${name}`}
        className={cn(
          'absolute z-10 top-2 end-2 w-10 h-10 flex items-center justify-center rounded-full transition-colors',
          inWishlist ? 'bg-primary-600 text-white' : 'bg-white text-neutral-700 hover:text-primary-600'
        )}
      >
        <Heart className={cn('w-[1.125rem] h-[1.125rem]', inWishlist && 'fill-current')} />
      </button>

      <div className="pt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3
            className={cn(
              'text-sm font-medium leading-snug line-clamp-2',
              onDark ? 'text-white' : 'text-neutral-900 dark:text-white'
            )}
          >
            <Link href={`/products/${getProductSlug(name)}`} className="after:absolute after:inset-0 after:rounded-2xl">
              {name}
            </Link>
          </h3>
          <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
            <span
              className={cn(
                'text-base font-semibold',
                onDark ? 'text-pistachio-300' : 'text-primary-600 dark:text-primary-300'
              )}
            >
              {formatPrice(salePrice ?? product.price, locale)}
            </span>
            {salePrice && (
              <s className={cn('text-xs', onDark ? 'text-primary-200' : 'text-neutral-500 dark:text-neutral-400')}>
                {formatPrice(product.price, locale)}
              </s>
            )}
          </p>
        </div>

        {cartEnabled && !product.outOfStock && (
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`${t('addToCart')}: ${name}`}
            className={cn(
              'relative z-10 shrink-0 w-10 h-10 flex items-center justify-center rounded-full transition-colors active:scale-95',
              onDark
                ? 'bg-pistachio-300 text-primary-900 hover:bg-pistachio-200'
                : 'bg-primary-100 text-primary-700 hover:bg-primary-600 hover:text-white dark:bg-primary-900 dark:text-primary-100 dark:hover:bg-primary-600'
            )}
          >
            <ShoppingBag className="w-[1.125rem] h-[1.125rem]" />
          </button>
        )}
      </div>
    </article>
  );
}
