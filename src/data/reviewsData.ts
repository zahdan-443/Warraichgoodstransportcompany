export interface VerifiedAggregateRating {
  ratingValue: number;
  reviewCount: number;
  bestRating?: number;
  worstRating?: number;
}

export interface VerifiedCustomerReview {
  authorName: string;
  ratingValue: number;
  reviewBody: string;
  datePublished: string;
  sourceName?: string;
}

/**
 * Verified Google Business Profile aggregate rating.
 * Single source of truth for both visible Reviews display and JSON-LD aggregateRating.
 */
export const VERIFIED_BUSINESS_RATING: VerifiedAggregateRating = {
  ratingValue: 5.0,
  reviewCount: 18,
  bestRating: 5,
  worstRating: 1,
};

/**
 * Individual customer review quotes. Kept empty until verbatim verified quotes are supplied.
 */
export const VERIFIED_CUSTOMER_REVIEWS: VerifiedCustomerReview[] = [];
