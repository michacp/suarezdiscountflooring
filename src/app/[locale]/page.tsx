// src/app/[locale]/page.tsx
export const runtime = 'edge';
import HeroSection from '@/features/landing/components/HeroSection';
import ServicesGrid from '@/features/landing/components/ServicesGrid';
import WorkSection from '@/features/landing/components/WorkSection';
import LatestPostsSection from '@/features/landing/components/LatestPostsSection';
import QuoteSection from '@/features/landing/components/QuoteSection';
import { WhyUsSection } from '../../features/landing/components/WhyUsSection';
import { ProcessSection } from '../../features/landing/components/ProcessSection';
import { ServiceAreaSection } from '../../features/landing/components/ServiceAreaSection';
import { FaqSection } from '../../features/landing/components/FaqSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <WhyUsSection />
     <ServicesGrid />
      <ProcessSection />
      <WorkSection />
      <ServiceAreaSection/>
      <FaqSection />
      <LatestPostsSection />
      <QuoteSection />
    </main>
  );
}