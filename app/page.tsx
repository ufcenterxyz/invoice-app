'use client';

import { HeroSection } from '@/components/landing/hero-section';
import { SectionDivider } from '@/components/landing/section-divider';
import { HowItWorks } from '@/components/landing/how-it-works';
import { FeaturesGrid } from '@/components/landing/features-grid';
import { UseCases } from '@/components/landing/use-cases';
import { FAQ } from '@/components/landing/faq';
import { FinalCTA } from '@/components/landing/final-cta';
import { Footer } from '@/components/footer';

export default function LandingPage() {
  return (
    <div className="-mt-16">
      <HeroSection />
      <SectionDivider />
      <HowItWorks />
      <FeaturesGrid />
      <UseCases />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
