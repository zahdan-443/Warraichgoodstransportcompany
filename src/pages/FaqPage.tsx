import React from 'react';
import { FaqAndReviewsSection } from '../components/FaqAndReviewsSection';

export const FaqPage: React.FC = () => {
  return (
    <div className="motion-page" data-reveal="fade-up">
      <FaqAndReviewsSection />
    </div>
  );
};
