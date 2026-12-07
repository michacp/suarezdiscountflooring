import { setRequestLocale, getTranslations } from 'next-intl/server';
import { buildMetadata } from '@/shared/seo/buildMetadata';
import GalleryTabs from '@/features/gallery/components/GalleryTabs';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return buildMetadata({ locale, path: '/gallery', page: 'gallery' });
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('gallery');

  return (
    <main className="pt-32 pb-20 px-4 bg-slate-50 min-h-screen">
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-brand-navy mb-4">
            {t('pageTitle')}
          </h1>
          <p className="text-slate-600 leading-relaxed">{t('pageSubtitle')}</p>
        </div>

        <GalleryTabs />
      </div>
    </main>
  );
}