import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { buttonStyles } from '@/components/ui/Button';
import { Award, BadgePercent, Tag } from 'lucide-react';

export function WhyChooseUs() {
  const t = useTranslations('home');
  const ct = useTranslations('common');

  const features = [
    { icon: Award, title: t('quality'), desc: t('qualityDesc') },
    { icon: Tag, title: t('crueltyFree'), desc: t('crueltyFreeDesc') },
    { icon: BadgePercent, title: t('shipping'), desc: t('shippingDesc') },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div className="relative aspect-[4/3] lg:aspect-[5/6] rounded-3xl overflow-hidden">
          <Image
            src="/images/powders.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl lg:text-5xl font-semibold leading-tight rtl:leading-snug text-neutral-900 dark:text-white text-balance">
            {t('whyChooseUs')}
          </h2>
          <ul className="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-5 py-6">
                <feature.icon className="w-7 h-7 shrink-0 text-primary-600 dark:text-primary-300" strokeWidth={1.5} />
                <div>
                  <h3 className="text-lg font-medium text-neutral-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-1 text-neutral-600 dark:text-neutral-400">{feature.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/about" className={buttonStyles('outline', 'lg', 'mt-6')}>
            {ct('about')}
          </Link>
        </div>
      </div>
    </section>
  );
}
