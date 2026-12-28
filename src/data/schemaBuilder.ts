import {
  COMPANY_INFO,
  FLEET_DATA,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  OFFICIAL_SAME_AS_URLS,
  SAMUNDRI_GEO_CENTER,
  SAMUNDRI_SERVICE_RADIUS_METERS,
} from './companyData';
import { CORRIDOR_BY_PATH } from './corridorsData';
import { FLEET_FAQS, MAIN_FAQS } from './faqData';
import { VERIFIED_BUSINESS_RATING, VERIFIED_CUSTOMER_REVIEWS } from './reviewsData';
import { BASE_SITE_URL, RouteSeoEntry, SEO_METADATA_MAP } from './seoMetadata';

export interface SchemaFaqInput {
  q: string;
  a: string;
}

export interface SchemaBreadcrumbInput {
  name: string;
  item: string;
}

export interface BuildSchemaOptions {
  path: string;
  language?: 'en' | 'ur';
  seo?: RouteSeoEntry;
  breadcrumbs?: SchemaBreadcrumbInput[];
  faqs?: SchemaFaqInput[];
}

export function getDefaultBreadcrumbs(
  normalizedPath: string,
  language: 'en' | 'ur' = 'en'
): SchemaBreadcrumbInput[] {
  const isUr = language === 'ur';

  // Homepage is the site root; emitting sibling nav pages as a BreadcrumbList is invalid hierarchy.
  if (normalizedPath === '/') {
    return [];
  }

  const homeCrumb: SchemaBreadcrumbInput = {
    name: isUr ? 'مرکزی صفحہ' : 'Home',
    item: `${BASE_SITE_URL}/`,
  };

  const corridor = CORRIDOR_BY_PATH[normalizedPath];
  if (corridor) {
    return [
      homeCrumb,
      { name: isUr ? 'سروس کے علاقے' : 'Service Areas', item: `${BASE_SITE_URL}/service-areas/` },
      {
        name: isUr ? corridor.shortLinkLabelUr : corridor.shortLinkLabelEn,
        item: `${BASE_SITE_URL}/${corridor.slug}/`,
      },
    ];
  }

  const labelMap: Record<string, { en: string; ur: string }> = {
    '/fleet': { en: 'Fleet', ur: 'ہماری گاڑیاں' },
    '/services': { en: 'Services', ur: 'سروسز' },
    '/booking': { en: 'Booking', ur: 'کرایہ و بکنگ' },
    '/service-areas': { en: 'Service Areas', ur: 'سروس کے علاقے' },
    '/faq': { en: 'FAQ', ur: 'عام سوالات' },
    '/about': { en: 'About Us', ur: 'کاروباری تعارف' },
    '/verify': { en: 'Verify Bilty', ur: 'بلٹی تصدیق' },
    '/privacy-policy': { en: 'Privacy Policy', ur: 'پرائیویسی پالیسی' },
    '/terms': { en: 'Terms & Conditions', ur: 'شرائط و ضوابط' },
  };

  const entry = labelMap[normalizedPath];
  if (!entry) return [homeCrumb];

  return [
    homeCrumb,
    {
      name: isUr ? entry.ur : entry.en,
      item: `${BASE_SITE_URL}${normalizedPath}/`,
    },
  ];
}

export function getRouteFaqs(
  normalizedPath: string,
  language: 'en' | 'ur' = 'en'
): SchemaFaqInput[] {
  const isUr = language === 'ur';
  if (normalizedPath === '/') {
    return MAIN_FAQS.slice(0, 4).map((f) => ({
      q: isUr ? f.questionUr : f.questionEn,
      a: isUr ? f.answerUr : f.answerEn,
    }));
  }

  if (normalizedPath === '/faq') {
    return MAIN_FAQS.map((f) => ({
      q: isUr ? f.questionUr : f.questionEn,
      a: isUr ? f.answerUr : f.answerEn,
    }));
  }

  if (normalizedPath === '/fleet') {
    return FLEET_FAQS.map((f) => ({
      q: isUr ? f.questionUr : f.questionEn,
      a: isUr ? f.answerUr : f.answerEn,
    }));
  }

  const corridor = CORRIDOR_BY_PATH[normalizedPath];
  if (corridor) {
    return corridor.faqs.map((f) => ({
      q: isUr ? f.questionUr : f.questionEn,
      a: isUr ? f.answerUr : f.answerEn,
    }));
  }

  return [];
}

/**
 * Builds a lean, policy-compliant Schema.org JSON-LD graph.
 * - Full entity definitions (Organization, LocalBusiness, Person, WebSite) live on `/` and `/about/`
 *   so inner pages avoid repeating 60 KB of identical boilerplate JSON-LD.
 * - Homepage omits BreadcrumbList (invalid to list sibling pages as hierarchy).
 * - aggregateRating is emitted only when matching individual customer reviews are present on-page.
 */
export function buildSchemaGraph(options: BuildSchemaOptions): Record<string, unknown> {
  const language = options.language ?? 'en';
  const isUr = language === 'ur';
  const normalizedPath = options.path.replace(/\/+$/, '') || '/';
  const seo = options.seo || SEO_METADATA_MAP[normalizedPath] || SEO_METADATA_MAP['/'];
  const title = isUr ? seo.titleUr : seo.titleEn;
  const description = isUr ? seo.descriptionUr : seo.descriptionEn;
  const breadcrumbs = options.breadcrumbs ?? getDefaultBreadcrumbs(normalizedPath, language);
  const faqs = options.faqs ?? getRouteFaqs(normalizedPath, language);
  const corridor = CORRIDOR_BY_PATH[normalizedPath];

  const isPrimaryIdentityPage = normalizedPath === '/' || normalizedPath === '/about';

  const logoId = `${BASE_SITE_URL}/#logo`;
  const websiteId = `${BASE_SITE_URL}/#website`;
  const orgId = `${BASE_SITE_URL}/#organization`;
  const personId = `${BASE_SITE_URL}/#person`;
  const businessId = `${BASE_SITE_URL}/#business`;
  const webPageId = `${seo.canonicalUrl}#webpage`;
  const faqId = `${seo.canonicalUrl}#faq`;
  const fleetListId = `${BASE_SITE_URL}/fleet/#fleet-list`;

  const postalAddress = {
    '@type': 'PostalAddress',
    streetAddress: COMPANY_INFO.streetAddressEnglish,
    addressLocality: COMPANY_INFO.cityEnglish,
    addressRegion: 'Punjab',
    postalCode: COMPANY_INFO.postalCode,
    addressCountry: 'PK',
  };

  const contactPoint = {
    '@type': 'ContactPoint',
    telephone: '+92-300-5370443',
    url: `https://wa.me/${COMPANY_INFO.whatsappNumber}`,
    email: COMPANY_INFO.email,
    contactType: 'customer service',
    areaServed: 'PK',
    availableLanguage: ['Urdu', 'Punjabi', 'English'],
  };

  const samundriGeoCircle = {
    '@type': 'GeoCircle',
    name: '50 km Primary Dispatch Radius Around Samundri',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: SAMUNDRI_GEO_CENTER.latitude,
      longitude: SAMUNDRI_GEO_CENTER.longitude,
    },
    geoRadius: SAMUNDRI_SERVICE_RADIUS_METERS,
  };

  const graph: Record<string, unknown>[] = [];

  if (isPrimaryIdentityPage) {
    const logoObject = {
      '@type': 'ImageObject',
      '@id': logoId,
      url: `${BASE_SITE_URL}/images/logo.png`,
      contentUrl: `${BASE_SITE_URL}/images/logo.png`,
      width: 503,
      height: 496,
      caption: 'Warraich Goods Transport Company Official Logo',
    };

    const websiteNode = {
      '@type': 'WebSite',
      '@id': websiteId,
      name: COMPANY_INFO.nameEnglish,
      alternateName: [COMPANY_INFO.nameUrdu, 'Warraich Goods'],
      url: `${BASE_SITE_URL}/`,
      publisher: { '@id': orgId },
      inLanguage: ['en', 'ur'],
    };

    const organizationNode = {
      '@type': 'Organization',
      '@id': orgId,
      name: COMPANY_INFO.nameEnglish,
      legalName: COMPANY_INFO.nameEnglish,
      url: `${BASE_SITE_URL}/`,
      logo: { '@id': logoId },
      foundingDate: '2008',
      founder: { '@id': personId },
      taxID: COMPANY_INFO.ntn,
      telephone: '+92-300-5370443',
      email: COMPANY_INFO.email,
      address: postalAddress,
      contactPoint,
      sameAs: OFFICIAL_SAME_AS_URLS,
    };

    const personNode = {
      '@type': 'Person',
      '@id': personId,
      name: COMPANY_INFO.proprietorEnglish,
      alternateName: COMPANY_INFO.proprietorUrdu,
      jobTitle: COMPANY_INFO.proprietorRoleEnglish,
      url: `${BASE_SITE_URL}/about/`,
      worksFor: { '@id': orgId },
      image: `${BASE_SITE_URL}/images/proprietor-zahdan-nasar-warraich.webp`,
    };

    const businessNode: Record<string, unknown> = {
      '@type': ['LocalBusiness', 'MovingCompany'],
      '@id': businessId,
      name: COMPANY_INFO.nameEnglish,
      alternateName: ['Warraich Goods', COMPANY_INFO.nameUrdu],
      url: `${BASE_SITE_URL}/`,
      logo: { '@id': logoId },
      image: [
        `${BASE_SITE_URL}/images/hero-highway-background.webp`,
        `${BASE_SITE_URL}/images/fleet-mazda-6-wheeler.webp`,
        `${BASE_SITE_URL}/images/fleet-bedford-heavy.webp`,
      ],
      parentOrganization: { '@id': orgId },
      founder: { '@id': personId },
      description: isUr
        ? COMPANY_INFO.profileDescriptionUrdu
        : COMPANY_INFO.profileDescriptionEnglish,
      address: postalAddress,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SAMUNDRI_GEO_CENTER.latitude,
        longitude: SAMUNDRI_GEO_CENTER.longitude,
      },
      hasMap: GOOGLE_MAPS_URL,
      telephone: '+92-300-5370443',
      email: COMPANY_INFO.email,
      taxID: COMPANY_INFO.ntn,
      priceRange: 'PKR',
      currenciesAccepted: 'PKR',
      paymentAccepted: 'Cash, Bank Transfer',
      openingHours: 'Mo-Su 09:00-18:00',
      areaServed: [
        samundriGeoCircle,
        { '@type': 'City', name: 'Samundri' },
        { '@type': 'City', name: 'Faisalabad' },
        { '@type': 'Country', name: 'Pakistan' },
      ],
      sameAs: OFFICIAL_SAME_AS_URLS,
      potentialAction: [
        {
          '@type': 'ReserveAction',
          name: 'Book a Truck or Request Freight Quote',
          target: `${BASE_SITE_URL}/booking/`,
        },
        {
          '@type': 'ReviewAction',
          name: 'Leave a Verified Google Review',
          target: GOOGLE_REVIEW_URL,
        },
      ],
    };

    // Only emit aggregateRating when verified individual reviews are rendered on-page
    // to stay compliant with Google's LocalBusiness self-serving review guidelines.
    if (
      VERIFIED_BUSINESS_RATING &&
      VERIFIED_BUSINESS_RATING.reviewCount > 0 &&
      VERIFIED_CUSTOMER_REVIEWS.length > 0
    ) {
      businessNode.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: VERIFIED_BUSINESS_RATING.ratingValue,
        reviewCount: VERIFIED_BUSINESS_RATING.reviewCount,
        bestRating: VERIFIED_BUSINESS_RATING.bestRating ?? 5,
        worstRating: VERIFIED_BUSINESS_RATING.worstRating ?? 1,
      };
      businessNode.review = VERIFIED_CUSTOMER_REVIEWS.map((rev) => ({
        '@type': 'Review',
        author: { '@type': 'Person', name: rev.authorName },
        datePublished: rev.datePublished,
        reviewBody: rev.reviewBody,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: rev.ratingValue,
          bestRating: 5,
          worstRating: 1,
        },
      }));
    }

    graph.push(logoObject, websiteNode, organizationNode, personNode, businessNode);
  }

  const webPageType =
    normalizedPath === '/about'
      ? ['WebPage', 'AboutPage']
      : normalizedPath === '/booking'
      ? ['WebPage', 'ContactPage']
      : normalizedPath === '/fleet' || normalizedPath === '/service-areas'
      ? ['WebPage', 'CollectionPage']
      : 'WebPage';

  const webPageNode: Record<string, unknown> = {
    '@type': webPageType,
    '@id': webPageId,
    url: seo.canonicalUrl,
    name: title,
    description,
    inLanguage: language,
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: seo.ogImage,
      width: seo.ogImageWidth,
      height: seo.ogImageHeight,
      caption: seo.ogImageAlt,
    },
    isPartOf: { '@id': websiteId },
    about: { '@id': businessId },
  };

  if (normalizedPath === '/fleet') {
    webPageNode.mainEntity = { '@id': fleetListId };
  } else if (corridor) {
    webPageNode.mainEntity = { '@id': `${seo.canonicalUrl}#service` };
  } else if (faqs.length > 0) {
    webPageNode.mainEntity = { '@id': faqId };
  } else if (normalizedPath === '/about') {
    webPageNode.mainEntity = { '@id': businessId };
  }

  graph.push(webPageNode);

  if (breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${seo.canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: item.item,
      })),
    });
  }

  if (corridor) {
    graph.push({
      '@type': 'Service',
      '@id': `${seo.canonicalUrl}#service`,
      name: isUr ? corridor.titleUr : corridor.titleEn,
      serviceType: 'Full Truckload (FTL) Commercial Goods Transport',
      description: isUr ? corridor.heroSummaryUr : corridor.heroSummaryEn,
      url: seo.canonicalUrl,
      image: seo.ogImage,
      provider: {
        '@type': 'LocalBusiness',
        '@id': businessId,
        name: COMPANY_INFO.nameEnglish,
        url: `${BASE_SITE_URL}/`,
        telephone: '+92-300-5370443',
      },
      areaServed: [
        samundriGeoCircle,
        { '@type': 'Country', name: 'Pakistan' },
      ],
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${BASE_SITE_URL}/booking/`,
        servicePhone: '+92-300-5370443',
      },
    });
  }

  if (normalizedPath === '/services') {
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${BASE_SITE_URL}/services/#catalog`,
      name: isUr
        ? 'وڑائچ گڈز ٹرانسپورٹ سروسز'
        : 'Warraich Goods Transport & Shifting Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isUr
              ? 'گھریلو سامان اور فرنیچر شفٹنگ'
              : 'Home Shifting & Household Furniture Relocation',
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isUr ? 'کمرشل آفس ری لوکیشن' : 'Commercial Office Relocation',
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isUr
              ? 'زرعی منڈی و غلہ ٹرانسپورٹ'
              : 'Agricultural Mandi & Grain Transport',
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: isUr
              ? 'کارپوریٹ فریٹ و NTN ٹیکس انوائسنگ (7779394-1)'
              : 'Corporate Freight & NTN Tax Invoicing (NTN: 7779394-1)',
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
          },
        },
      ],
    });
  }

  if (normalizedPath === '/fleet') {
    graph.push({
      '@type': 'ItemList',
      '@id': fleetListId,
      name: isUr ? 'وڑائچ گڈز کمرشل فلیٹ' : 'Warraich Goods Commercial Truck Fleet',
      numberOfItems: FLEET_DATA.length,
      itemListElement: FLEET_DATA.map((truck, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          '@id': `${BASE_SITE_URL}/fleet/#service-${truck.id}`,
          name: isUr ? truck.nameUrdu : truck.nameEnglish,
          serviceType: 'Full Truckload (FTL) Commercial Vehicle Hire',
          description: isUr ? truck.subtitleUrdu : truck.subtitleEnglish,
          url: `${BASE_SITE_URL}/fleet/#fleet-card-${truck.id}`,
          image: `${BASE_SITE_URL}/${truck.image.replace(/^\.\//, '')}`,
          provider: { '@id': businessId },
          areaServed: 'Pakistan',
        },
      })),
    });
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': faqId,
      url: seo.canonicalUrl,
      inLanguage: language,
      isPartOf: { '@id': websiteId },
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
