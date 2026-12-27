import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck,
  MapPin,
  Star,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { MAIN_FAQS } from '../data/faqData';
import { COMPANY_INFO, GOOGLE_MAPS_URL, GOOGLE_REVIEW_URL } from '../data/companyData';
import { VERIFIED_BUSINESS_RATING, VERIFIED_CUSTOMER_REVIEWS } from '../data/reviewsData';
import { TrustCarousel } from './MotionPrimitives';

interface FaqAndReviewsSectionProps {
  headingAs?: 'h1' | 'h2';
  isHomePreview?: boolean;
}

export const FaqAndReviewsSection: React.FC<FaqAndReviewsSectionProps> = ({
  headingAs = 'h1',
  isHomePreview = false,
}) => {
  const HeadingTag = headingAs;
  const SubHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { language } = useLanguage();
  const isUrdu = language === 'ur';
  const tFaq = TRANSLATIONS[language].reviews;

  const faqsSource = isHomePreview ? MAIN_FAQS.slice(0, 4) : MAIN_FAQS;
  const currentFaqs = faqsSource.map((item) => ({
    q: isUrdu ? item.questionUr : item.questionEn,
    a: isUrdu ? item.answerUr : item.answerEn,
  }));

  return (
    <section id="faq-reviews" className="py-14 sm:py-18 md:py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div data-reveal="" className="text-center mb-10 sm:mb-12">
            <div className={`inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-amber-900 mb-4 shadow-sm ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              <HelpCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>{tFaq.badge}</span>
            </div>
            <HeadingTag className={`text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {tFaq.title}
            </HeadingTag>
            <p className={`text-slate-600 mt-3 text-sm sm:text-base max-w-2xl mx-auto ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
              {tFaq.subtitle}
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {currentFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  data-reveal=""
                  style={{ '--reveal-delay': `${index * 60}ms` } as React.CSSProperties}
                  className={`card-interactive rounded-2xl overflow-hidden border bg-white shadow-sm transition-all duration-300 ${isOpen ? 'border-amber-200 shadow-[0_10px_30px_-20px_rgba(217,164,65,0.6)]' : 'border-slate-200 hover:border-slate-300'}`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-4 sm:py-4.5 px-4 sm:px-5 flex items-center justify-between gap-4 text-start hover:bg-slate-50/80 transition-colors cursor-pointer"
                  >
                    <span className={`font-bold text-sm sm:text-base text-slate-900 leading-relaxed text-start ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {faq.q}
                    </span>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 flex-shrink-0 ${isOpen ? 'bg-amber-50 border-amber-200 text-amber-700 rotate-180' : 'bg-white border-slate-200 text-slate-500'}`}>
                      <ChevronDown className="faq-chevron w-4 h-4" />
                    </span>
                  </button>
                  <div className={`faq-accordion ${isOpen ? 'faq-accordion-open' : ''}`} aria-hidden={!isOpen}>
                    <div className="faq-accordion-inner">
                      <div className={`px-4 sm:px-5 pb-5 pt-1 text-slate-700 text-sm leading-relaxed border-t border-slate-100 bg-gradient-to-b from-amber-50/30 to-white ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {isHomePreview && (
            <div className="mt-6 text-center">
              <Link
                to="/faq/"
                className={`btn-animated inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 font-bold px-6 py-3 text-xs sm:text-sm transition-colors ${isUrdu ? 'font-urdu' : 'font-sans'}`}
              >
                <span>{isUrdu ? 'تمام عام سوالات دیکھیں' : 'View all FAQs'}</span>
              </Link>
            </div>
          )}

          {/* Auto-Sliding Verified Trust & Service Standards Carousel (pauses on hover) */}
          <div data-reveal="">
            <TrustCarousel headingAs={SubHeadingTag} />
          </div>

          {/* Verified Customer Reviews (Rendered automatically when populated in reviewsData.ts) */}
          {VERIFIED_CUSTOMER_REVIEWS.length > 0 && (
            <div data-reveal="" className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {VERIFIED_CUSTOMER_REVIEWS.map((rev, idx) => (
                <div
                  key={`${rev.authorName}-${idx}`}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${rev.ratingValue} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`w-4 h-4 ${
                            starIdx < Math.round(rev.ratingValue)
                              ? 'text-amber-500 fill-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">
                      {rev.sourceName || 'Google Business Profile'}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm text-slate-700 leading-relaxed ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    &ldquo;{rev.reviewBody}&rdquo;
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-200/80">
                    <span className="font-bold text-slate-900">{rev.authorName}</span>
                    <span className="font-mono">{rev.datePublished}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Google Business Profile Reviews & Direct Verification Box */}
          <div data-reveal="" data-reveal-variant="zoom-in" className="mt-8 bg-gradient-to-br from-slate-950 via-slate-900 to-[#111a2e] text-white rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_-25px_rgba(15,23,42,0.9)] border border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className={`space-y-2 text-center lg:text-start ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <div className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                    <span>{isUrdu ? 'تصدیق شدہ گوگل بزنس پروفائل' : 'Verified Google Business Profile'}</span>
                  </div>
                  {VERIFIED_BUSINESS_RATING && VERIFIED_BUSINESS_RATING.reviewCount > 0 && (
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors"
                    >
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />
                      <span>
                        {isUrdu
                          ? `گوگل پر ${VERIFIED_BUSINESS_RATING.ratingValue.toFixed(1)} ★ • ${VERIFIED_BUSINESS_RATING.reviewCount} ریویوز`
                          : `${VERIFIED_BUSINESS_RATING.ratingValue.toFixed(1)} ★ on Google • ${VERIFIED_BUSINESS_RATING.reviewCount} reviews`}
                      </span>
                    </a>
                  )}
                </div>

                <SubHeadingTag className="text-lg sm:text-xl font-bold text-white flex items-center justify-center lg:justify-start gap-2">
                  <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <span>{isUrdu ? 'گوگل میپس ریویوز اور مستند سروس ریکارڈ' : 'Google Maps Reviews & Authentic Service Record'}</span>
                </SubHeadingTag>

                <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
                  {isUrdu
                    ? 'ہم خود سے لکھے ہوئے فرضی ریویوز شائع نہیں کرتے۔ آپ گوگل میپس اور ٹرسٹ پائلٹ پر ہمارے حقیقی صارفین کی رائے دیکھ سکتے ہیں یا اپنا تجربہ شیئر کر سکتے ہیں۔'
                    : 'We never publish fabricated testimonials. Check our verified Google Maps listing and Trustpilot profile to read real customer feedback or leave your own review.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 w-full lg:w-auto flex-shrink-0">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-animated inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                >
                  <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{isUrdu ? 'گوگل میپس لوکیشن و ریویوز' : 'Google Maps Profile'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                </a>

                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-animated inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors shadow-sm cursor-pointer ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                >
                  <Star className="w-4 h-4 fill-slate-950 flex-shrink-0" />
                  <span>{isUrdu ? 'گوگل پر ریویو دیں' : 'Review on Google'}</span>
                </a>

                <a
                  href={COMPANY_INFO.trustpilotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-animated inline-flex items-center justify-center gap-2 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{isUrdu ? 'ٹرسٹ پائلٹ' : 'Trustpilot'}</span>
                  <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                </a>

                <Link
                  to="/service-areas/"
                  className={`btn-animated inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                >
                  <span>{isUrdu ? 'شہروں کی فہرست' : 'Service Areas'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
