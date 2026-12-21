import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { buttonStyles } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { MAPS_URL, WHATSAPP_NUMBER } from '@/lib/utils';

export default function AboutPage() {
  const t = useTranslations('about');
  const ct = useTranslations('common');

  const values = [
    { title: t('value1Title'), text: t('value1Text') },
    { title: t('value2Title'), text: t('value2Text') },
    { title: t('value3Title'), text: t('value3Text') },
    { title: t('value4Title'), text: t('value4Text') },
  ];

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div>
          <h1 className="text-4xl lg:text-6xl font-semibold leading-tight rtl:leading-snug text-neutral-900 dark:text-white text-balance">
            {t('title')}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">{t('storyText')}</p>
        </div>
        <div className="relative aspect-[4/5] max-h-[40rem] w-full rounded-3xl overflow-hidden">
          <Image
            src="/images/cream-hands.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-blush text-primary-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-2xl lg:text-3xl font-semibold">{t('missionTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t('missionText')}</p>
          </div>
          <div>
            <h2 className="text-2xl lg:text-3xl font-semibold">{t('visionTitle')}</h2>
            <p className="mt-4 text-lg leading-relaxed">{t('visionText')}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div className="relative aspect-[3/2] lg:aspect-[4/5] lg:max-h-[40rem] w-full rounded-3xl overflow-hidden lg:order-last">
          <Image
            src="/images/brushes.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-right"
          />
        </div>
        <div>
          <h2 className="text-3xl lg:text-4xl font-semibold text-neutral-900 dark:text-white">{t('valuesTitle')}</h2>
          <dl className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
            {values.map((value) => (
              <div key={value.title} className="py-5">
                <dt className="text-lg font-medium text-primary-700 dark:text-primary-200">{value.title}</dt>
                <dd className="mt-1 leading-relaxed text-neutral-700 dark:text-neutral-300">{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative bg-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="lg:w-1/2 lg:pe-10">
            <h2 className="text-3xl lg:text-4xl font-semibold">{t('contactTitle')}</h2>
            <h3 className="mt-8 text-lg font-medium">{t('locationTitle')}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-primary-100">{t('locationText')}</p>
            <h3 className="mt-6 text-lg font-medium">{t('whatsappTitle')}</h3>
            <p className="mt-2 text-primary-100">
              <span dir="ltr">{t('whatsappNumber')}</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className={buttonStyles('accent', 'lg')}>
                <WhatsAppIcon className="w-5 h-5" />
                {ct('orderOnWhatsapp')}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles('outline', 'lg', 'border-primary-300 text-white hover:bg-primary-700 dark:text-white dark:hover:bg-primary-700')}
              >
                <MapPin className="w-5 h-5" />
                {ct('directions')}
              </a>
            </div>
          </div>
        </div>
          <iframe
            src={`${MAPS_URL}&output=embed`}
            className="block w-full h-80 border-0 lg:absolute lg:inset-y-0 lg:end-0 lg:w-1/2 lg:h-full"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={t('locationTitle')}
          />
      </section>
    </>
  );
}
