'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useCart } from '@/providers/CartProvider';
import { Button, buttonStyles } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { formatPrice, WHATSAPP_NUMBER } from '@/lib/utils';
import { useToast } from '@/providers/ToastProvider';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function CartPage() {
  const t = useTranslations('cart');
  const ct = useTranslations('common');
  const cht = useTranslations('checkout');
  const locale = useLocale();
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const { showToast } = useToast();

  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', address: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || !form.name.trim() || !form.address.trim() || !form.phone.trim()) {
      return;
    }

    // Validate phone number format (between 10 and 15 digits, allowing leading +)
    const phoneRegex = /^\+?[0-9\s-]{10,15}$/;
    if (!phoneRegex.test(form.phone.trim().replace(/\s+/g, ''))) {
      showToast(locale === 'ar' ? 'يرجى إدخال رقم هاتف صالح' : 'Please enter a valid phone number', 'error');
      return;
    }

    setSubmitting(true);

    let orderNumber = '';
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: form.name,
          customerAddress: form.address,
          customerPhone: form.phone,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            price: i.price,
          })),
          total: totalPrice,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        orderNumber = `#${data.order.id}`;
      } else {
        const data = await res.json().catch(() => ({}));
        showToast(data.error || (locale === 'ar' ? 'تعذر إنشاء الطلب' : 'Unable to create order'), 'error');
        return;
      }
    } catch {
      showToast(locale === 'ar' ? 'تعذر إنشاء الطلب' : 'Unable to create order', 'error');
      return;
    } finally {
      setSubmitting(false);
    }

    const itemLines = items
      .map((i) => `• ${locale === 'ar' ? i.nameAr : i.nameEn} x${i.quantity} = ${formatPrice(i.price * i.quantity)}`)
      .join('\n');

    const message = [
      '🛍️ *طلب جديد / New Order*',
      orderNumber ? `📋 *رقم الطلب / Order No:* ${orderNumber}` : '',
      '',
      `👤 *الاسم / Name:* ${form.name}`,
      `📍 *العنوان / Address:* ${form.address}`,
      `📞 *الهاتف / Phone:* ${form.phone}`,
      '',
      '*المنتجات / Items:*',
      itemLines,
      '',
      `💰 *الإجمالي / Total:* ${formatPrice(totalPrice)}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
    clearCart();
    setShowCheckout(false);
    window.open(url, '_blank');
  };

  const stepButton =
    'w-10 h-10 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors';

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center">
        <span className="inline-flex w-20 h-20 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-200">
          <ShoppingBag className="w-8 h-8" strokeWidth={1.5} />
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

      <div className="mt-8 grid lg:grid-cols-[minmax(0,1fr)_24rem] gap-10 lg:gap-16 items-start">
        <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border-y border-neutral-200 dark:border-neutral-800">
          {items.map((item) => {
            const name = locale === 'ar' ? item.nameAr : item.nameEn;
            return (
              <li key={`${item.productId}-${item.variantId ?? 'base'}`} className="flex gap-4 sm:gap-6 py-6">
                <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  {item.image ? (
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingBag className="w-7 h-7 text-neutral-300 dark:text-neutral-600" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-x-6 gap-y-1">
                    <div className="min-w-0">
                      <h2 className="font-medium text-neutral-900 dark:text-white line-clamp-2">{name}</h2>
                      {item.variantName && (
                        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                          {ct('variant')}: {item.variantName}
                        </p>
                      )}
                    </div>
                    <p className="font-semibold text-neutral-900 dark:text-white whitespace-nowrap">
                      {formatPrice(item.price * item.quantity, locale)}
                    </p>
                  </div>

                  <div className="mt-auto pt-3 flex items-center gap-2">
                    <div className="flex items-center rounded-full border border-neutral-300 dark:border-neutral-700 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                        aria-label={`${ct('decrease')}: ${name}`}
                        className={stepButton}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                        aria-label={`${ct('increase')}: ${name}`}
                        className={stepButton}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.variantId)}
                      aria-label={`${ct('removeFromCart')}: ${name}`}
                      className="w-10 h-10 flex items-center justify-center rounded-full text-neutral-600 dark:text-neutral-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950 dark:hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="lg:sticky lg:top-28 p-6 lg:p-8 rounded-3xl bg-primary-50 dark:bg-neutral-900">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">{t('orderSummary')}</h2>
          <div className="mt-5 flex items-baseline justify-between gap-4">
            <span className="text-neutral-700 dark:text-neutral-300">{ct('total')}</span>
            <span className="text-2xl font-semibold text-primary-600 dark:text-primary-300">
              {formatPrice(totalPrice, locale)}
            </span>
          </div>

          {showCheckout ? (
            <form onSubmit={handlePlaceOrder} className="mt-6 pt-6 border-t border-primary-200 dark:border-neutral-700 space-y-4">
              <h3 className="font-medium text-neutral-900 dark:text-white">{cht('customerInfo')}</h3>
              <Input
                id="checkout-name"
                label={cht('name')}
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <Input
                id="checkout-address"
                label={cht('address')}
                autoComplete="street-address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
              <Input
                id="checkout-phone"
                type="tel"
                label={cht('phone')}
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                <WhatsAppIcon className="w-5 h-5" />
                {t('placeOrder')}
              </Button>
              <Button type="button" variant="ghost" className="w-full" onClick={() => setShowCheckout(false)}>
                {ct('cancel')}
              </Button>
            </form>
          ) : (
            <Button size="lg" className="mt-6 w-full" onClick={() => setShowCheckout(true)}>
              {ct('checkout')}
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}
