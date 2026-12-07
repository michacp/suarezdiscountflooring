import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import HeroSection from '@/features/landing/components/HeroSection';
import ServicesGrid from '@/features/landing/components/ServicesGrid';
import WorkSection from '@/features/landing/components/WorkSection';
import LatestPostsSection from '@/features/landing/components/LatestPostsSection';
import QuoteSection from '@/features/landing/components/QuoteSection';
import { WhyUsSection } from '@/features/landing/components/WhyUsSection';
import { ProcessSection } from '@/features/landing/components/ProcessSection';
import { ServiceAreaSection } from '@/features/landing/components/ServiceAreaSection';
import { FaqSection } from '@/features/landing/components/FaqSection';
import JsonLd from '@/shared/seo/JsonLd';
import { buildMetadata } from '@/shared/seo/buildMetadata';
import { SITE } from '@/shared/config/site';
import { CONTACT } from '@/shared/config/contact';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return buildMetadata({ locale, path: '/', page: 'home' });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  // Negocio de servicio a domicilio: area atendida = estado, sin dirección exacta
  const businessSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    image: `${SITE.url}${SITE.ogImage}`,
    logo: `${SITE.url}/images/logo.png`,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    areaServed: [
      { '@type': 'State', name: SITE.state },
      { '@type': 'City', name: SITE.city },
    ],
    sameAs: [CONTACT.facebookUrl, CONTACT.instagramUrl],
  };

  return (
    <main>
      <JsonLd data={businessSchema} />
      <HeroSection />
      <WhyUsSection />
      <ServicesGrid />
      <ProcessSection />
      <WorkSection />
      <ServiceAreaSection />
      <FaqSection />
      <LatestPostsSection />
      <QuoteSection />
    </main>
  );
}