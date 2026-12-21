import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getProductSlug(name: string): string {
  return name
    .normalize('NFKC')
    .trim()
    .toLocaleLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'product';
}

/** Store WhatsApp number in international format, as wa.me requires. */
export const WHATSAPP_NUMBER = '201281834012';

export const MAPS_URL = 'https://maps.google.com/maps?q=31.19740104675293,29.889686584472656&z=17';

/** Pass `locale` on shopper-facing pages so digits match the page language. */
export function formatPrice(price: number | string, locale?: string): string {
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return new Intl.NumberFormat(locale === 'en' ? 'en-EG' : 'ar-EG', {
    style: 'currency',
    currency: 'EGP',
    ...(locale && Number.isInteger(num) ? { minimumFractionDigits: 0 } : {}),
  }).format(num);
}

/** Folds case, Arabic diacritics and common letter variants so searches match. */
export function normalizeSearch(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

export function getLocalizedField(
  item: { nameEn: string; nameAr: string; descriptionEn?: string | null; descriptionAr?: string | null },
  field: 'name' | 'description',
  locale: string
): string {
  if (field === 'name') {
    return locale === 'ar' ? item.nameAr : item.nameEn;
  }
  if (field === 'description') {
    return locale === 'ar' ? (item.descriptionAr || '') : (item.descriptionEn || '');
  }
  return '';
}
