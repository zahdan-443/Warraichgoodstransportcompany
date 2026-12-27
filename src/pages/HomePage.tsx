import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { QuickRouteRateBar } from '../components/QuickRouteRateBar';
import { FleetCardsSection } from '../components/FleetCardsSection';
import { FaqAndReviewsSection } from '../components/FaqAndReviewsSection';
import {
  HomeTrustStrip,
  HomeServicesCompact,
  HomeHowBookingWorks,
  HomePopularRoutesCompact,
  HomeExploreMoreContact,
} from '../components/HomeCompactSections';

export const HomePage: React.FC = () => {
  return (
    <>
      {/* 1. Hero + Quote CTA */}
      <HeroSection />
      <QuickRouteRateBar />

      {/* 2. Trust Strip (Since 2008 · FBR NTN · 5.0 / 18 Google Reviews) */}
      <HomeTrustStrip />

      {/* 3. Fleet Categories (Exact 4 Categories, untouched) */}
      <FleetCardsSection />

      {/* 4. Clickable Core Services */}
      <HomeServicesCompact />

      {/* 5. How Booking Works */}
      <HomeHowBookingWorks />

      {/* 6. Popular Two-Way Routes */}
      <HomePopularRoutesCompact />

      {/* 7. Google Reviews & Short FAQ Preview (4 Questions) */}
      <FaqAndReviewsSection headingAs="h2" isHomePreview={true} />

      {/* 8. Explore Dedicated Pages & Direct Contact */}
      <HomeExploreMoreContact />
    </>
  );
};
