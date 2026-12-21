'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { getLocalizedField, formatPrice, cn } from '@/lib/utils';
import { useCart } from '@/providers/CartProvider';
import { useWishlist } from '@/providers/WishlistProvider';
import { useFeatureFlags } from '@/providers/FeatureFlagsProvider';
import { useToast } from '@/providers/ToastProvider';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { ProductCard } from '@/components/products/ProductCard';
import { ShoppingBag, Heart, Star, ChevronLeft, Minus, Plus } from 'lucide-react';

interface ProductDetailsClientProps {
  product: any;
  reviews: any[];
  relatedProducts: any[];
  locale: string;
}

export function ProductDetailsClient({
  product,
  reviews,
  relatedProducts,
  locale,
}: ProductDetailsClientProps) {
  const t = useTranslations('common');
  const pt = useTranslations('products');
  const tt = useTranslations('toast');
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { cartEnabled } = useFeatureFlags();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState<number | undefined>(
    product.variants?.find((variant: any) => !variant.outOfStock)?.id
  );
  const [reviewForm, setReviewForm] = useState({ author: '', rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [allReviews, setAllReviews] = useState(reviews);

  const name = getLocalizedField(product, 'name', locale);
  const description = getLocalizedField(product, 'description', locale);
  const inWishlist = isInWishlist(product.id);
  const avgRating =
    allReviews.length > 0
      ? (allReviews.reduce((sum: number, r: any) => sum + r.rating, 0) / allReviews.length).toFixed(1)
      : null;

  const effectivePrice = product.isOnSale && product.discountPrice
    ? parseFloat(product.discountPrice)
    : parseFloat(product.price);
  const selectedVariant = product.variants?.find((variant: any) => variant.id === selectedVariantId);
  const purchasePrice = selectedVariant ? parseFloat(selectedVariant.price) : effectivePrice;

  const handleAddToCart = () => {
    if (product.outOfStock || selectedVariant?.outOfStock || (product.variants?.length > 0 && !selectedVariant)) return;
    for (let i = 0; i < qty; i++) {
      addItem({
        productId: product.id,
        variantId: selectedVariant?.id,
        variantName: selectedVariant?.name,
        nameEn: product.nameEn,
        nameAr: product.nameAr,
        price: purchasePrice,
        image: product.image,
      });
    }
    showToast(pt('addedToCart'));
  };

  const handleWishlist = () => {
    toggleItem({
      productId: product.id,
      nameEn: product.nameEn,
      nameAr: product.nameAr,
      price: effectivePrice,
      image: product.image,
    });
    showToast(inWishlist ? t('removeFromWishlist') : pt('addedToWishlist'));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) return;
    setSubmittingReview(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, ...reviewForm }),
      });

      if (res.ok) {
        const data = await res.json();
        setAllReviews([data.review, ...allReviews]);
        setReviewForm({ author: '', rating: 5, comment: '' });
        showToast(tt('reviewSubmitted') || 'Review submitted!');
      }
    } catch {
      showToast(tt('reviewError') || 'Failed to submit review', 'error');
    }

    setSubmittingReview(false);
  };

  const salePrice = product.isOnSale && product.discountPrice ? product.discountPrice : null;
  const unavailable =
    product.outOfStock || selectedVariant?.outOfStock || (product.variants?.length > 0 && !selectedVariant);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 py-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-300 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
        {t('products')}
      </Link>

      <div className="mt-4 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div className="aspect-square rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          {product.image ? (
            <img src={product.image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ShoppingBag className="w-20 h-20 text-neutral-300 dark:text-neutral-600" />
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-28 lg:py-6">
          <h1 className="text-3xl lg:text-4xl font-semibold leading-tight rtl:leading-snug text-neutral-900 dark:text-white">
            {name}
          </h1>

          {avgRating && (
            <a href="#reviews" className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
              <Stars rating={Math.round(parseFloat(avgRating))} />
              {avgRating} ({allReviews.length})
            </a>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-3xl font-semibold text-primary-600 dark:text-primary-300">
              {formatPrice(purchasePrice, locale)}
            </span>
            {salePrice && !selectedVariant && (
              <>
                <s className="text-lg text-neutral-500 dark:text-neutral-400">{formatPrice(product.price, locale)}</s>
                <span className="px-3 py-1 rounded-full bg-pistachio-300 text-primary-900 text-xs font-semibold">
                  {Math.round((1 - parseFloat(salePrice) / parseFloat(product.price)) * 100)}% {t('off')}
                </span>
              </>
            )}
            {product.outOfStock && (
              <span className="px-3 py-1 rounded-full bg-neutral-900 dark:bg-neutral-700 text-white text-xs font-medium">
                {t('outOfStock')}
              </span>
            )}
          </div>

          {description && (
            <p className="mt-6 max-w-prose whitespace-pre-line leading-relaxed text-neutral-700 dark:text-neutral-300">
              {description}
            </p>
          )}

          {product.variants?.length > 0 && (
            <fieldset className="mt-8">
              <legend className="text-sm font-medium text-neutral-900 dark:text-white">{t('variant')}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variants.map((variant: any) => (
                  <label key={variant.id}>
                    <input
                      type="radio"
                      name="variant"
                      className="peer sr-only"
                      checked={variant.id === selectedVariantId}
                      disabled={variant.outOfStock}
                      onChange={() => setSelectedVariantId(variant.id)}
                    />
                    <span className="block px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-800 dark:text-neutral-200 cursor-pointer transition-colors hover:border-primary-500 peer-checked:border-primary-600 peer-checked:bg-primary-600 peer-checked:text-white peer-disabled:opacity-50 peer-disabled:line-through peer-disabled:cursor-not-allowed peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-500">
                      {variant.name}, {formatPrice(variant.price, locale)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {cartEnabled && !product.outOfStock && (
              <div className="flex items-center h-[3.25rem] rounded-full border border-neutral-300 dark:border-neutral-700">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-12 h-full flex items-center justify-center rounded-s-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  aria-label={t('decrease')}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="min-w-[2rem] text-center font-medium" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="w-12 h-full flex items-center justify-center rounded-e-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  aria-label={t('increase')}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            )}
            {cartEnabled && (
              <Button size="lg" onClick={handleAddToCart} disabled={unavailable} className="h-[3.25rem] flex-1 min-w-[9rem] px-4 whitespace-nowrap">
                <ShoppingBag className="w-5 h-5" />
                {product.outOfStock || selectedVariant?.outOfStock ? t('outOfStock') : t('addToCart')}
              </Button>
            )}
            <Button
              size="lg"
              variant={inWishlist ? 'primary' : 'outline'}
              onClick={handleWishlist}
              aria-pressed={inWishlist}
              aria-label={inWishlist ? t('removeFromWishlist') : t('addToWishlist')}
              className="w-[3.25rem] h-[3.25rem] p-0"
            >
              <Heart className={cn('w-5 h-5', inWishlist && 'fill-current')} />
            </Button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-20 lg:mt-28">
          <h2 className="text-2xl lg:text-3xl font-semibold text-neutral-900 dark:text-white">{pt('relatedProducts')}</h2>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6">
            {relatedProducts.map((p: any) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <section id="reviews" className="mt-20 lg:mt-28 scroll-mt-28 grid lg:grid-cols-[minmax(0,1fr)_24rem] gap-10 lg:gap-16 items-start">
        <div>
          <h2 className="text-2xl lg:text-3xl font-semibold text-neutral-900 dark:text-white">
            {pt('reviews')} ({allReviews.length})
          </h2>
          {allReviews.length > 0 ? (
            <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
              {allReviews.map((review: any) => (
                <li key={review.id} className="py-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-medium text-neutral-900 dark:text-white">{review.author}</span>
                    <Stars rating={review.rating} />
                  </div>
                  <p className="mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300">{review.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-neutral-600 dark:text-neutral-400">{pt('noReviews')}</p>
          )}
        </div>

        <form onSubmit={handleSubmitReview} className="p-6 rounded-3xl bg-primary-50 dark:bg-neutral-900 space-y-5">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{pt('writeReview')}</h3>
          <Input
            id="review-author"
            label={pt('yourName')}
            value={reviewForm.author}
            onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
            required
          />
          <fieldset>
            <legend className="text-sm font-medium text-neutral-700 dark:text-neutral-300">{pt('rating')}</legend>
            <div className="mt-1 flex -ms-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                  aria-label={`${pt('rating')}: ${star}/5`}
                  aria-pressed={star === reviewForm.rating}
                  className="p-1.5"
                >
                  <Star
                    className={cn(
                      'w-7 h-7 transition-colors',
                      star <= reviewForm.rating
                        ? 'text-accent-500 fill-accent-500'
                        : 'text-neutral-400 dark:text-neutral-600'
                    )}
                  />
                </button>
              ))}
            </div>
          </fieldset>
          <Textarea
            id="review-comment"
            label={pt('comment')}
            value={reviewForm.comment}
            onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
            required
          />
          <Button type="submit" disabled={submittingReview} className="w-full">
            {pt('submitReview')}
          </Button>
        </form>
      </section>
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating}/5`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            'w-4 h-4',
            star <= rating ? 'text-accent-500 fill-accent-500' : 'text-neutral-300 dark:text-neutral-600'
          )}
        />
      ))}
    </span>
  );
}
