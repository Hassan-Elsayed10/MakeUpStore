import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { buttonStyles } from '@/components/ui/Button';
import { SantaAndTree } from '@/components/season/SantaAndTree';
import { Snowfall } from '@/components/season/Snowfall';
import { ArrowRight, Snowflake } from 'lucide-react';

export function Hero() {
  const t = useTranslations('home');

  return (
    <section className="relative overflow-hidden bg-blush text-primary-900">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:py-20 lg:min-h-[min(44rem,calc(100svh-7.25rem))] flex items-center">
        <div className="max-w-xl animate-slide-up">
          <p className="season-only mb-5 flex items-center gap-2.5 text-lg sm:text-xl font-medium text-primary-700">
            <Snowflake className="w-5 h-5 shrink-0" aria-hidden="true" />
            {t('christmasGreeting')}
          </p>
          <h1 className="text-[2.5rem] sm:text-6xl xl:text-7xl font-semibold leading-[1.1] rtl:leading-[1.35] ltr:tracking-tight text-balance">
            {t('heroTitle')}
          </h1>
          <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-primary-900/90">{t('heroSubtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/products" className={buttonStyles('primary', 'lg')}>
              {t('shopNow')}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </Link>
            <Link
              href="/offers"
              className={buttonStyles('outline', 'lg', 'border-primary-800 text-primary-900 hover:bg-white/40 dark:border-primary-800 dark:text-primary-900 dark:hover:bg-white/40')}
            >
              {t('seeOffers')}
            </Link>
          </div>
        </div>
      </div>

      {/* Products enter from the outer edge, so the photo is mirrored in LTR */}
      <div className="hero-photo relative h-[22rem] sm:h-[28rem] lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[56%]">
        <Image
          src="/images/hero-bottles.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover object-[left_85%] ltr:-scale-x-100"
        />
      </div>

      {/* Stands in the gap between the text column and the products */}
      <SantaAndTree className="absolute bottom-2 start-3 h-48 sm:h-64 lg:h-[19rem] lg:start-[calc(max(2rem,(100vw-80rem)/2+2rem)+31rem)]" />
      <Snowfall />
    </section>
  );
}
