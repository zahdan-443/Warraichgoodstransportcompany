import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { QuickRouteRateBar } from '../components/QuickRouteRateBar';
import { FleetCardsSection } from '../components/FleetCardsSection';
import { CargoCategoriesPreview } from '../components/CargoCategoriesPreview';
import { WhyUsSection } from '../components/WhyUsSection';
import { FaqAndReviewsSection } from '../components/FaqAndReviewsSection';
import { DriverAppSection } from '../components/DriverAppSection';
import { BusinessIntroCard } from '../components/BusinessIntroCard';
import { BiltyTrackingSection } from '../components/BiltyTrackingSection';
import { HomeSeoAuthoritySection } from '../components/HomeSeoAuthoritySection';

export const HomePage: React.FC = () => {
  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Quick Quote on WhatsApp Bar */}
      <QuickRouteRateBar />

      {/* 3. Commercial Fleet Categories Overview */}
      <FleetCardsSection />

      {/* 4. Core Services & Cargo Preview */}
      <CargoCategoriesPreview />

      {/* 5. Trust & Guarantees */}
      <WhyUsSection />

      {/* 6. Reviews & Short FAQ Preview (links to /faq/) */}
      <FaqAndReviewsSection headingAs="h2" isHomePreview={true} />

      {/* 7. Compact Driver Portal / App Section */}
      <DriverAppSection />

      {/* 8. Official Company Information & Office Address */}
      <BusinessIntroCard />

      {/* 9. Online Bilty Verification */}
      <BiltyTrackingSection condensed={true} />

      {/* 10. Regional Freight Guides & SEO Directory (lower down for cleaner scan) */}
      <HomeSeoAuthoritySection />
    </>
  );
};
