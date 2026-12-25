import React from 'react';
import { FleetSection } from '../components/FleetSection';
import { CargoCategoriesSection } from '../components/CargoCategoriesSection';
import { FleetSpecificationsSection } from '../components/FleetSpecificationsSection';

export const FleetPage: React.FC = () => {
  return (
    <>
      {/* Full Fleet Section */}
      <FleetSection preview={false} />

      {/* Cargo Categories & Industry Specializations */}
      <CargoCategoriesSection />

      {/* Fleet-Unique Comparison Matrix, Pre-Dispatch Checklist & Fleet FAQs */}
      <FleetSpecificationsSection />
    </>
  );
};
