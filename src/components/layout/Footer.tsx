'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { MAPS_URL, WHATSAPP_NUMBER } from '@/lib/utils';
import { Facebook, Send, MapPin } from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/share/1ApMEkVMZK/?mibextid=wwXIfr' },
  { icon: TikTokIcon, label: 'TikTok', href: 'https://www.tiktok.com/@elmolk_lellah?_r=1&_t=ZS-95lGIgc08sz' },
  { icon: Send, label: 'Telegram', href: 'https://t.me/+SY2A65fyghQYf91V' },
];

export function Footer() {
  const t = useTranslations('common');
  const tf = useTranslations('footer');
  const ta = useTranslations('about');

  const columns = [
    {
      title: tf('quickLinks'),
      links: [
        { label: t('home'), href: '/' as const },
        { label: t('products'), href: '/products' as const },
        { label: t('about'), href: '/about' as const },
      ],
    },
    {
      title: tf('account'),
      links: [
        { label: t('wishlist'), href: '/wishlist' as const },
        { label: t('cart'), href: '/cart' as const },
        { label: t('offers'), href: '/offers' as const },
      ],
    },
  ];

  return (
    <footer className="bg-primary-950 text-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-2 lg:col-span-4">
            <p className="text-3xl font-semibold text-white leading-relaxed">{t('brand')}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-200">{tf('description')}</p>
            <div className="flex gap-2 mt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-primary-900 hover:bg-pistachio-300 hover:text-primary-900 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <h2 className="text-sm font-semibold text-white">{column.title}</h2>
              <ul className="mt-4 space-y-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-sm text-primary-200 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 lg:col-span-4">
            <h2 className="text-sm font-semibold text-white">{ta('contactTitle')}</h2>
            <p className="mt-4 text-sm leading-relaxed text-primary-200">{ta('locationText')}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-pistachio-300">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-pistachio-200">
                <MapPin className="w-4 h-4" />
                {t('directions')}
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-pistachio-200">
                <WhatsAppIcon className="w-4 h-4" />
                <span dir="ltr">{ta('whatsappNumber')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Cached pages can carry last year's date past New Year */}
        <p suppressHydrationWarning className="mt-14 pt-6 border-t border-primary-900 text-xs text-primary-300">
          &copy; {new Date().getFullYear()} {t('brand')}. {tf('rightsReserved')}
        </p>
      </div>
    </footer>
  );
}
