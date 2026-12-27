import {
  COMPANY_INFO,
  FLEET_DATA,
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  MASTER_CITIES,
  OFFICIAL_SAME_AS_URLS,
  SAMUNDRI_50KM_CITY_IDS,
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
  const homeCrumb: SchemaBreadcrumbInput = {
    name: isUr ? 'مرکزی صفحہ' : 'Home',
    item: `${BASE_SITE_URL}/`,
  };

  if (normalizedPath === '/') {
    return [
      homeCrumb,
      { name: isUr ? 'ہماری گاڑیاں' : 'Our Trucks', item: `${BASE_SITE_URL}/fleet/` },
      { name: isUr ? 'سروسز' : 'Services', item: `${BASE_SITE_URL}/services/` },
      { name: isUr ? 'کرایہ و بکنگ' : 'Rates & Booking', item: `${BASE_SITE_URL}/booking/` },
      { name: isUr ? 'سروس کے علاقے' : 'Service Areas', item: `${BASE_SITE_URL}/service-areas/` },
      { name: isUr ? 'عام سوالات' : 'FAQs', item: `${BASE_SITE_URL}/faq/` },
      { name: isUr ? 'کاروباری تعارف' : 'About Us', item: `${BASE_SITE_URL}/about/` },
    ];
  }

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
    '/fleet': { en: 'Our Trucks', ur: 'ہماری گاڑیاں' },
    '/services': { en: 'Services', ur: 'سروسز' },
    '/guarantees': { en: 'Guarantees & Cargo', ur: 'ضمانتیں و کارگو' },
    '/booking': { en: 'Rates & Booking', ur: 'کرایہ و بکنگ' },
    '/service-areas': { en: 'Service Areas', ur: 'سروس کے علاقے' },
    '/faq': { en: 'FAQs', ur: 'عام سوالات' },
    '/about': { en: 'About Us', ur: 'کاروباری تعارف' },
    '/verify': { en: 'Bilty Verification', ur: 'بلٹی تصدیق' },
    '/driver-dost': { en: 'Driver Dost App', ur: 'ڈرائیور دوست ایپ' },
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
  if (normalizedPath === '/' || normalizedPath === '/faq') {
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

export function buildSchemaGraph(options: BuildSchemaOptions): Record<string, unknown> {
  const language = options.language ?? 'en';
  const isUr = language === 'ur';
  const normalizedPath = options.path.replace(/\/+$/, '') || '/';
  const seo = options.seo || SEO_METADATA_MAP[normalizedPath] || SEO_METADATA_MAP['/'];
  const title = isUr ? seo.titleUr : seo.titleEn;
  const description = isUr ? seo.descriptionUr : seo.descriptionEn;
  const breadcrumbs = options.breadcrumbs ?? getDefaultBreadcrumbs(normalizedPath, language);
  const faqs = options.faqs ?? getRouteFaqs(normalizedPath, language);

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

  const samundri50KmCities = SAMUNDRI_50KM_CITY_IDS.map((id) =>
    MASTER_CITIES.find((c) => c.id === id)
  )
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => ({ '@type': 'City', name: c.nameEnglish }));

  const areaServed = [
    samundriGeoCircle,
    { '@type': 'AdministrativeArea', name: 'Tehsil Samundri, District Faisalabad' },
    { '@type': 'City', name: 'Samundri' },
    { '@type': 'City', name: 'Faisalabad' },
    ...MASTER_CITIES.filter(
      (city) => city.id !== 'samundri' && city.id !== 'faisalabad'
    ).map((city) => ({ '@type': 'City', name: city.nameEnglish })),
    { '@type': 'Country', name: 'Pakistan' },
  ];

  const sameAs = OFFICIAL_SAME_AS_URLS;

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
    alternateName: [
      COMPANY_INFO.nameUrdu,
      'Warraich Goods',
      'Warraich Goods Transport',
      'Warraich Transport',
    ],
    url: `${BASE_SITE_URL}/`,
    publisher: { '@id': orgId },
    about: { '@id': businessId },
    sameAs: [
      COMPANY_INFO.facebookUrl,
      COMPANY_INFO.instagramUrl,
      COMPANY_INFO.threadsUrl,
      COMPANY_INFO.youtubeUrl,
      COMPANY_INFO.xUrl,
      COMPANY_INFO.linkedinUrl,
      COMPANY_INFO.tiktokUrl,
      COMPANY_INFO.trustpilotUrl,
    ],
    inLanguage: ['en', 'ur'],
  };

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: COMPANY_INFO.proprietorEnglish,
    alternateName: COMPANY_INFO.proprietorUrdu,
    jobTitle: COMPANY_INFO.proprietorRoleEnglish,
    description:
      'Proprietor and Managing Director of Warraich Goods Transport Company, overseeing nationwide full-truckload freight dispatch, home shifting, and commercial cargo operations from Samundri, Faisalabad since 2008.',
    url: `${BASE_SITE_URL}/about/`,
    image: {
      '@type': 'ImageObject',
      url: `${BASE_SITE_URL}/images/proprietor-zahdan-nasar-warraich.webp`,
      width: 320,
      height: 427,
      caption: 'Zahdan Nasar Warraich - Proprietor & Managing Director',
    },
    telephone: '+92-300-5370443',
    email: COMPANY_INFO.email,
    worksFor: { '@id': orgId },
    affiliation: { '@id': businessId },
    nationality: { '@type': 'Country', name: 'Pakistan' },
    workLocation: {
      '@type': 'Place',
      name: 'Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, District Faisalabad, Punjab, Pakistan',
    },
    knowsLanguage: ['Urdu', 'Punjabi', 'English'],
    sameAs: [
      COMPANY_INFO.facebookUrl,
      COMPANY_INFO.instagramUrl,
      COMPANY_INFO.youtubeUrl,
    ],
  };

  const organizationNode = {
    '@type': 'Organization',
    '@id': orgId,
    name: COMPANY_INFO.nameEnglish,
    legalName: COMPANY_INFO.nameEnglish,
    alternateName: [
      COMPANY_INFO.nameUrdu,
      'Warraich Goods',
      'Warraich Goods Transport',
      'Warraich Transport',
    ],
    url: `${BASE_SITE_URL}/`,
    logo: { '@id': logoId },
    image: [
      { '@id': logoId },
      `${BASE_SITE_URL}/images/proprietor-zahdan-nasar-warraich.webp`,
      `${BASE_SITE_URL}/images/corporate-factory-dispatch.webp`,
    ],
    description:
      'Registered Pakistani commercial goods carrier and household shifting company operating nationwide full-truckload (FTL) freight dispatch from Samundri, District Faisalabad since 2008.',
    foundingDate: '2008',
    foundingLocation: {
      '@type': 'Place',
      name: 'Samundri, District Faisalabad, Punjab, Pakistan',
    },
    founder: { '@id': personId },
    taxID: COMPANY_INFO.ntn,
    telephone: '+92-300-5370443',
    email: COMPANY_INFO.email,
    address: postalAddress,
    contactPoint,
    areaServed,
    knowsAbout: [
      'Goods Transport in Samundri',
      'Commercial Trucking in Samundri & District Faisalabad',
      'Full Truckload (FTL) Freight Transport',
      'Home Shifting & Household Furniture Relocation',
      'Office Relocation',
      'Agricultural & Mandi Grain Transport',
      'Textile & Industrial Mill Cargo',
      'Computerized Weighbridge & Bilty Documentation',
    ],
    sameAs,
  };

  const businessNode: Record<string, unknown> = {
    '@type': ['LocalBusiness', 'MovingCompany'],
    '@id': businessId,
    additionalType: 'https://en.wikipedia.org/wiki/Freight_transport',
    name: COMPANY_INFO.nameEnglish,
    alternateName: [
      'Warraich Goods',
      COMPANY_INFO.nameUrdu,
      'Warraich Goods Transport Samundri',
    ],
    disambiguatingDescription:
      'Goods Transport Company & Commercial Trucking in Samundri, District Faisalabad — Full Truckload (FTL) Freight, Home Shifting & Office Relocation',
    url: `${BASE_SITE_URL}/`,
    logo: { '@id': logoId },
    image: [
      { '@id': logoId },
      `${BASE_SITE_URL}/images/proprietor-zahdan-nasar-warraich.webp`,
      `${BASE_SITE_URL}/images/fleet-shahzore-pickup.webp`,
      `${BASE_SITE_URL}/images/fleet-mazda-6-wheeler.webp`,
      `${BASE_SITE_URL}/images/fleet-sample-extended.webp`,
      `${BASE_SITE_URL}/images/fleet-bedford-heavy.webp`,
    ],
    sameAs,
    parentOrganization: { '@id': orgId },
    founder: { '@id': personId },
    employee: { '@id': personId },
    description: isUr
      ? COMPANY_INFO.profileDescriptionUrdu
      : COMPANY_INFO.profileDescriptionEnglish,
    address: postalAddress,
    location: {
      '@type': 'Place',
      name: 'Warraich Goods Transport Company — Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300',
      address: postalAddress,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 31.0638,
        longitude: 72.9522,
      },
      hasMap: GOOGLE_MAPS_URL,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 31.0638,
      longitude: 72.9522,
    },
    hasMap: GOOGLE_MAPS_URL,
    telephone: '+92-300-5370443',
    contactPoint,
    email: COMPANY_INFO.email,
    taxID: COMPANY_INFO.ntn,
    priceRange: 'PKR',
    currenciesAccepted: 'PKR',
    paymentAccepted: 'Cash, Bank Transfer',
    openingHours: 'Mo-Su 09:00-18:00',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '18:00',
      },
    ],
    areaServed,
    potentialAction: [
      {
        '@type': 'ReserveAction',
        name: 'Book a Truck or Request Freight Quote',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${BASE_SITE_URL}/booking/`,
          actionPlatform: [
            'http://schema.org/DesktopWebPlatform',
            'http://schema.org/MobileWebPlatform',
          ],
        },
      },
      {
        '@type': 'ReviewAction',
        name: 'Leave a Verified Google Review',
        target: GOOGLE_REVIEW_URL,
      },
      {
        '@type': 'ReviewAction',
        name: 'Review on Trustpilot',
        target: COMPANY_INFO.trustpilotUrl,
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: isUr
        ? 'وڑائچ گڈز ٹرانسپورٹ سروسز اور کمرشل ٹرک فلیٹ'
        : 'Goods Transport, Commercial Truck Fleet & Shifting Services',
      itemListElement: [
        {
          '@type': 'Offer',
          url: `${BASE_SITE_URL}/goods-transport-faisalabad-samundri/`,
          availability: 'https://schema.org/InStock',
          eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
          seller: { '@id': businessId },
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_SITE_URL}/goods-transport-faisalabad-samundri/#service`,
            name: isUr
              ? 'سمندری اور ضلع فیصل آباد میں گڈز ٹرانسپورٹ'
              : 'Goods Transport in Samundri & District Faisalabad',
            serviceType: 'Commercial Goods Transport & Trucking Service',
            category: 'Full Truckload (FTL) Dispatch',
            description: isUr
              ? 'اوکاڑہ - فیصل آباد روڈ، نزد 466 چوک، اشرف آباد، سمندری 37300 سے ڈجکوٹ، مریدوالا، خدر والا، رجانہ، ماموں کانجن، کنجوانی، گوجرہ، تاندلیانوالہ، فیصل آباد اور ملک بھر کے لیے براہِ راست مکمل گاڑی کی ترسیل۔'
              : 'Direct full truckload goods transport dispatched from Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300 across Dijkot, Mureed Wala (Mureedwala), Khiderwala, Rajana (Rajhana), Mamun Kanjan (Mamunkanjan / Manukanjam), Kanjwani, Gojra, Tandlianwala, Faisalabad, and all cities in Pakistan.',
            url: `${BASE_SITE_URL}/goods-transport-faisalabad-samundri/`,
            image: `${BASE_SITE_URL}/images/corporate-factory-dispatch.webp`,
            provider: { '@id': businessId },
            areaServed: [
              samundriGeoCircle,
              ...samundri50KmCities,
              { '@type': 'City', name: 'Faisalabad' },
              { '@type': 'Country', name: 'Pakistan' },
            ],
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${BASE_SITE_URL}/booking/`,
              servicePhone: '+92-300-5370443',
            },
          },
        },
        ...FLEET_DATA.map((truck) => {
          const specs: Record<string, string>[] = [];
          if (truck.capacity && truck.capacity !== '—') {
            specs.push({
              '@type': 'PropertyValue',
              name: 'Load Capacity',
              value: isUr ? truck.capacityUrdu : truck.capacity,
            });
          }
          if (truck.bodySizeEn && truck.bodySizeEn !== '—') {
            specs.push({
              '@type': 'PropertyValue',
              name: 'Body Size',
              value: isUr ? truck.bodySizeUr : truck.bodySizeEn,
            });
          }
          if (truck.widthEn && truck.widthEn !== '—') {
            specs.push({
              '@type': 'PropertyValue',
              name: 'Width',
              value: isUr ? truck.widthUr : truck.widthEn,
            });
          }
          return {
            '@type': 'Offer',
            url: `${BASE_SITE_URL}/fleet/#fleet-card-${truck.id}`,
            availability:
              truck.availability === 'on-requirement'
                ? 'https://schema.org/PreOrder'
                : 'https://schema.org/InStock',
            eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
            seller: { '@id': businessId },
            itemOffered: {
              '@type': 'Service',
              '@id': `${BASE_SITE_URL}/fleet/#service-${truck.id}`,
              name: isUr ? truck.nameUrdu : truck.nameEnglish,
              serviceType: 'Full Truckload (FTL) Commercial Vehicle Hire',
              category: isUr ? truck.categoryLabelUr : truck.categoryLabelEn,
              description: `${isUr ? truck.subtitleUrdu : truck.subtitleEnglish} ${
                isUr ? truck.bestForLineUr : truck.bestForLineEn
              }`,
              url: `${BASE_SITE_URL}/fleet/#fleet-card-${truck.id}`,
              image: `${BASE_SITE_URL}/${truck.image.replace(/^\.\//, '')}`,
              provider: { '@id': businessId },
              areaServed: 'Pakistan',
              availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: `${BASE_SITE_URL}/booking/`,
                servicePhone: '+92-300-5370443',
              },
              ...(specs.length > 0 ? { additionalProperty: specs } : {}),
            },
          };
        }),
        {
          '@type': 'Offer',
          url: `${BASE_SITE_URL}/services/`,
          availability: 'https://schema.org/InStock',
          eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
          seller: { '@id': businessId },
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_SITE_URL}/services/#home-shifting`,
            name: isUr
              ? 'گھریلو سامان اور فرنیچر شفٹنگ'
              : 'Home Shifting & Household Furniture Relocation',
            serviceType: 'Household Moving & Shifting',
            category: 'Residential Relocation',
            description: isUr
              ? 'سمندری، فیصل آباد اور پورے پاکستان میں گھریلو فرنیچر اور سامان کی واٹر پروف ترپال اور مخصوص گاڑی کے ساتھ محفوظ منتقلی۔'
              : 'Safe dedicated-truck household shifting from Samundri and Faisalabad to Lahore, Islamabad, Karachi, and all cities in Pakistan with waterproof tarpaulin cover.',
            url: `${BASE_SITE_URL}/services/`,
            image: `${BASE_SITE_URL}/images/cargo-home-shifting-relocation.webp`,
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${BASE_SITE_URL}/booking/`,
              servicePhone: '+92-300-5370443',
            },
          },
        },
        {
          '@type': 'Offer',
          url: `${BASE_SITE_URL}/services/`,
          availability: 'https://schema.org/InStock',
          eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
          seller: { '@id': businessId },
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_SITE_URL}/services/#office-relocation`,
            name: isUr ? 'کمرشل آفس ری لوکیشن' : 'Commercial Office Relocation',
            serviceType: 'Commercial Office Moving',
            category: 'Office Relocation',
            description: isUr
              ? 'دفتری فرنیچر، آئی ٹی آلات اور ریکارڈ کی پورے پاکستان میں بروقت اور مخصوص گاڑی کے ذریعے منتقلی۔'
              : 'Dedicated cargo trucks for moving office furniture, IT equipment, and commercial files locally or between cities on scheduled dates.',
            url: `${BASE_SITE_URL}/services/`,
            image: `${BASE_SITE_URL}/images/why-dedicated-trucks-only.webp`,
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${BASE_SITE_URL}/booking/`,
              servicePhone: '+92-300-5370443',
            },
          },
        },
        {
          '@type': 'Offer',
          url: `${BASE_SITE_URL}/services/`,
          availability: 'https://schema.org/InStock',
          eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
          seller: { '@id': businessId },
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_SITE_URL}/services/#agri-mandi`,
            name: isUr
              ? 'زرعی منڈی و غلہ ٹرانسپورٹ'
              : 'Agricultural Mandi & Grain Transport',
            serviceType: 'Agricultural & Bulk Crop Freight',
            category: 'Agricultural Logistics',
            description: isUr
              ? 'گندم، مکئی، چاول، بیج اور کھاد کے تھیلوں کی کمپیوٹرائزڈ کانٹا پرچی اور ڈبل واٹر پروف ترپال کے ساتھ فل ٹرک ترسیل۔'
              : 'Full-truckload transport for wheat, maize, rice, seed, and fertilizer bags with computerized weighbridge slips and double waterproof tarpaulin protection.',
            url: `${BASE_SITE_URL}/services/`,
            image: `${BASE_SITE_URL}/images/cargo-agricultural-produce-grains.webp`,
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${BASE_SITE_URL}/booking/`,
              servicePhone: '+92-300-5370443',
            },
          },
        },
        {
          '@type': 'Offer',
          url: `${BASE_SITE_URL}/services/`,
          availability: 'https://schema.org/InStock',
          eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
          seller: { '@id': businessId },
          itemOffered: {
            '@type': 'Service',
            '@id': `${BASE_SITE_URL}/services/#corporate-ntn`,
            name: isUr
              ? 'کارپوریٹ فریٹ و NTN ٹیکس انوائسنگ (7779394-1)'
              : 'Corporate Freight & NTN Tax Invoicing (NTN: 7779394-1)',
            serviceType: 'Corporate Contract Freight & Industrial Haulage',
            category: 'Enterprise Freight Logistics',
            description: isUr
              ? 'ٹیکسٹائل ملز اور فیکٹریوں کے لیے ماہانہ کنٹریکٹ، FBR رجسٹرڈ NTN انوائسنگ، تحریری بلٹی اور دستخط شدہ POD سروس۔'
              : 'Monthly and annual rate contracts for mills and factories with FBR-registered NTN billing, written bilty receipts, and signed Proof of Delivery (POD).',
            url: `${BASE_SITE_URL}/services/`,
            image: `${BASE_SITE_URL}/images/cargo-textile-industrial-supplies.webp`,
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceUrl: `${BASE_SITE_URL}/booking/`,
              servicePhone: '+92-300-5370443',
            },
          },
        },
      ],
    },
  };

  if (VERIFIED_BUSINESS_RATING && VERIFIED_BUSINESS_RATING.reviewCount > 0) {
    businessNode.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: VERIFIED_BUSINESS_RATING.ratingValue,
      reviewCount: VERIFIED_BUSINESS_RATING.reviewCount,
      bestRating: VERIFIED_BUSINESS_RATING.bestRating ?? 5,
      worstRating: VERIFIED_BUSINESS_RATING.worstRating ?? 1,
    };
  }

  if (VERIFIED_CUSTOMER_REVIEWS.length > 0) {
    businessNode.review = VERIFIED_CUSTOMER_REVIEWS.map((rev) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: rev.authorName,
      },
      datePublished: rev.datePublished,
      reviewBody: rev.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: rev.ratingValue,
        bestRating: 5,
        worstRating: 1,
      },
      ...(rev.sourceName
        ? {
            publisher: {
              '@type': 'Organization',
              name: rev.sourceName,
            },
          }
        : {}),
    }));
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
  } else if (faqs.length > 0) {
    webPageNode.mainEntity = { '@id': faqId };
  } else if (normalizedPath === '/about') {
    webPageNode.mainEntity = { '@id': businessId };
    webPageNode.mentions = [{ '@id': personId }];
  }

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': `${seo.canonicalUrl}#breadcrumb`,
    itemListElement: breadcrumbs.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.item,
    })),
  };

  const graph: Record<string, unknown>[] = [
    logoObject,
    websiteNode,
    personNode,
    organizationNode,
    businessNode,
    webPageNode,
    breadcrumbNode,
  ];

  if (normalizedPath === '/fleet') {
    graph.push({
      '@type': 'ItemList',
      '@id': fleetListId,
      name: isUr ? 'وڑائچ گڈز کمرشل فلیٹ' : 'Warraich Goods Commercial Truck Fleet',
      numberOfItems: FLEET_DATA.length,
      itemListElement: FLEET_DATA.map((truck, idx) => {
        const specs: Record<string, string>[] = [];
        if (truck.capacity && truck.capacity !== '—') {
          specs.push({
            '@type': 'PropertyValue',
            name: 'Load Capacity',
            value: isUr ? truck.capacityUrdu : truck.capacity,
          });
        }
        if (truck.bodySizeEn && truck.bodySizeEn !== '—') {
          specs.push({
            '@type': 'PropertyValue',
            name: 'Body Size',
            value: isUr ? truck.bodySizeUr : truck.bodySizeEn,
          });
        }
        return {
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Service',
            '@id': `${BASE_SITE_URL}/fleet/#service-${truck.id}`,
            name: isUr ? truck.nameUrdu : truck.nameEnglish,
            serviceType: 'Full Truckload (FTL) Commercial Vehicle Hire',
            description: `${isUr ? truck.subtitleUrdu : truck.subtitleEnglish} ${
              isUr ? truck.bestForLineUr : truck.bestForLineEn
            }`,
            url: `${BASE_SITE_URL}/fleet/#fleet-card-${truck.id}`,
            image: `${BASE_SITE_URL}/${truck.image.replace(/^\.\//, '')}`,
            provider: { '@id': businessId },
            areaServed: 'Pakistan',
            offers: {
              '@type': 'Offer',
              url: `${BASE_SITE_URL}/booking/`,
              availability:
                truck.availability === 'on-requirement'
                  ? 'https://schema.org/PreOrder'
                  : 'https://schema.org/InStock',
              eligibleRegion: { '@type': 'Country', name: 'Pakistan' },
            },
            ...(specs.length > 0 ? { additionalProperty: specs } : {}),
          },
        };
      }),
    });
  }

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': faqId,
      url: seo.canonicalUrl,
      inLanguage: language,
      isPartOf: { '@id': websiteId },
      about: { '@id': businessId },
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
