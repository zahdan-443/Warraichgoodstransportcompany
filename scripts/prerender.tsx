import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import App, { SsrPagesMap } from '../src/App';
import { LanguageProvider } from '../src/context/LanguageContext';
import { MASTER_CITIES } from '../src/data/companyData';
import { CORRIDOR_SEO_PAGES } from '../src/data/corridorsData';
import { FLEET_FAQS as SHARED_FLEET_FAQS, MAIN_FAQS as SHARED_MAIN_FAQS } from '../src/data/faqData';
import { buildSchemaGraph } from '../src/data/schemaBuilder';
import { ALL_SEO_ENTRIES, SEO_METADATA_MAP } from '../src/data/seoMetadata';
import { findBanned } from './bannedPatterns.mjs';
import { FleetPage } from '../src/pages/FleetPage';
import { ServicesPage } from '../src/pages/ServicesPage';
import { BookingPage } from '../src/pages/BookingPage';
import { ServiceAreasPage } from '../src/pages/ServiceAreasPage';
import { FaqPage } from '../src/pages/FaqPage';
import { AboutPage } from '../src/pages/AboutPage';
import { BiltyVerificationPage } from '../src/pages/BiltyVerificationPage';
import { CorridorSeoPage } from '../src/pages/CorridorSeoPage';
import { PrivacyPolicyPage } from '../src/pages/PrivacyPolicyPage';
import { TermsPage } from '../src/pages/TermsPage';
import { RoadConditionsPage } from '../src/pages/RoadConditionsPage';
import { ContactPage } from '../src/pages/ContactPage';

const SSR_PAGES: SsrPagesMap = {
  '/fleet': FleetPage,
  '/services': ServicesPage,
  '/booking': BookingPage,
  '/service-areas': ServiceAreasPage,
  '/faq': FaqPage,
  '/about': AboutPage,
  '/verify': BiltyVerificationPage,
  '/privacy-policy': PrivacyPolicyPage,
  '/terms': TermsPage,
  '/motorway-road-conditions-pakistan': RoadConditionsPage,
  '/contact': ContactPage,
  corridor: CorridorSeoPage,
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RouteConfig {
  path: string;
  outputFile: string;
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogImageType: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogImageAlt: string;
  breadcrumbList: {
    name: string;
    item: string;
  }[];
  faqs?: { q: string; a: string }[];
  expectedText: string;
}

const SITE_BASENAME = '';
const BASE_SITE_URL = 'https://warraichgoods.eu.cc';

const IMAGE_METADATA_MAP: Record<string, { type: string; width: number; height: number }> = {
  'images/cargo-textile-industrial-supplies.webp': { type: 'image/webp', width: 720, height: 402 },
  'images/why-dedicated-trucks-only.webp': { type: 'image/webp', width: 640, height: 357 },
  'images/fleet-shahzore-pickup.webp': { type: 'image/webp', width: 560, height: 312 },
  'images/fleet-mazda-6-wheeler.webp': { type: 'image/webp', width: 840, height: 630 },
  'images/fleet-bedford-heavy.webp': { type: 'image/webp', width: 560, height: 312 },
  'images/cargo-home-shifting-relocation.webp': { type: 'image/webp', width: 720, height: 402 },
  'images/cargo-agricultural-produce-grains.webp': { type: 'image/webp', width: 720, height: 402 },
  'images/fleet-sample-extended.webp': { type: 'image/webp', width: 560, height: 312 },
  'images/cargo-heavy-machinery-steel.webp': { type: 'image/webp', width: 600, height: 450 },
  'images/corporate-factory-dispatch.webp': { type: 'image/webp', width: 720, height: 402 },
};

const MAIN_FAQS: { q: string; a: string }[] = SHARED_MAIN_FAQS.map((f) => ({
  q: f.questionEn,
  a: f.answerEn,
}));

const FLEET_FAQS: { q: string; a: string }[] = SHARED_FLEET_FAQS.map((f) => ({
  q: f.questionEn,
  a: f.answerEn,
}));

const CORE_ROUTES: RouteConfig[] = [
  {
    path: '/',
    outputFile: 'index.html',
    title: 'Warraich Goods | Goods Transport in Samundri & Pakistan',
    description:
      'Goods transport with pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities. Shahzor, JAC, Mazda, Bedford & Sample trucks across Pakistan. Call 0300-5370443.',
    canonicalUrl: `${BASE_SITE_URL}/`,
    ogTitle: 'Warraich Goods | Goods Transport in Samundri & Pakistan',
    ogDescription:
      'Goods transport with pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities. Shahzor, JAC, Mazda, Bedford & Sample trucks across Pakistan. Call 0300-5370443.',
    ogImage: `${BASE_SITE_URL}/images/hero-highway-background.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 1120,
    ogImageHeight: 625,
    ogImageAlt: 'Warraich Goods Transport commercial trucks on Pakistan highways',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
    ],
    faqs: MAIN_FAQS.slice(0, 4),
    expectedText: 'Warraich Goods',
  },
  {
    path: '/fleet',
    outputFile: 'fleet/index.html',
    title: 'Truck Rental in Samundri | Shahzor, Mazda & Bedford',
    description:
      '9 dedicated vehicles: Shahzor, JAC, 12–20 ft Mazda, Bedford (22 Ton) & Sample (18 Ton) trucks for shifting & commercial cargo. Call 0300-5370443.',
    canonicalUrl: `${BASE_SITE_URL}/fleet/`,
    ogTitle: 'Truck Rental in Samundri | Shahzor, Mazda & Bedford',
    ogDescription:
      '9 dedicated vehicles: Shahzor, JAC, 12–20 ft Mazda, Bedford (22 Ton) & Sample (18 Ton) trucks for shifting & commercial cargo. Call 0300-5370443.',
    ogImage: `${BASE_SITE_URL}/images/fleet-mazda-6-wheeler.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 840,
    ogImageHeight: 630,
    ogImageAlt: 'Mazda 6-Wheeler Commercial Freight Truck - Warraich Goods',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Fleet', item: `${BASE_SITE_URL}/fleet/` },
    ],
    faqs: FLEET_FAQS,
    expectedText: 'Shahzor',
  },
  {
    path: '/services',
    outputFile: 'services/index.html',
    title: 'Goods Transport & Shifting Services | Warraich Goods',
    description:
      'Dedicated truck transport, home shifting, and office moving services from Samundri and nearby pickup cities to all cities in Pakistan. NTN 7779394-1.',
    canonicalUrl: `${BASE_SITE_URL}/services/`,
    ogTitle: 'Goods Transport & Shifting Services | Warraich Goods',
    ogDescription:
      'Dedicated truck transport, home shifting, and office moving services from Samundri and nearby pickup cities to all cities in Pakistan. NTN 7779394-1.',
    ogImage: `${BASE_SITE_URL}/images/corporate-factory-dispatch.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Commercial Factory Dispatch & Corporate Goods Transport',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Services', item: `${BASE_SITE_URL}/services/` },
    ],
    expectedText: '7779394-1',
  },
  {
    path: '/booking',
    outputFile: 'booking/index.html',
    title: 'Goods Transport Rate & Booking | Warraich Goods',
    description:
      'Get a WhatsApp quote for Shahzor, JAC, Mazda, Bedford or Sample trucks. Home shifting, commercial cargo & return loads to Samundri. Call 0300-5370443.',
    canonicalUrl: `${BASE_SITE_URL}/booking/`,
    ogTitle: 'Goods Transport Rate & Booking | Warraich Goods',
    ogDescription:
      'Get a WhatsApp quote for Shahzor, JAC, Mazda, Bedford or Sample trucks. Home shifting, commercial cargo & return loads to Samundri. Call 0300-5370443.',
    ogImage: `${BASE_SITE_URL}/images/workflow-motorway-corridor.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Motorway Route Freight Booking & WhatsApp Quote',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Booking', item: `${BASE_SITE_URL}/booking/` },
    ],
    expectedText: 'Get a Quote / Book a Truck',
  },
  {
    path: '/service-areas',
    outputFile: 'service-areas/index.html',
    title: 'Service Areas Across Pakistan | Warraich Goods',
    description:
      'Pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities, dedicated FTL delivery across Pakistan, and return backhaul loads.',
    canonicalUrl: `${BASE_SITE_URL}/service-areas/`,
    ogTitle: 'Service Areas Across Pakistan | Warraich Goods',
    ogDescription:
      'Pickup from Samundri, Dijkot, Gojra, Tandlianwala and nearby cities, dedicated FTL delivery across Pakistan, and return backhaul loads.',
    ogImage: `${BASE_SITE_URL}/images/hero-highway-background.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 1120,
    ogImageHeight: 625,
    ogImageAlt: 'Warraich Goods Transport Nationwide Highway Service Network',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Service Areas', item: `${BASE_SITE_URL}/service-areas/` },
    ],
    expectedText: 'Service Areas',
  },
  {
    path: '/faq',
    outputFile: 'faq/index.html',
    title: 'Truck Transport Cost & FAQs | Warraich Goods',
    description:
      'Answers to what is the cost of transporting goods by truck in Pakistan, Samundri & Gojra dispatch, bilty receipts, and FTL rules.',
    canonicalUrl: `${BASE_SITE_URL}/faq/`,
    ogTitle: 'Truck Transport Cost & FAQs | Warraich Goods',
    ogDescription:
      'Answers to what is the cost of transporting goods by truck in Pakistan, Samundri & Gojra dispatch, bilty receipts, and FTL rules.',
    ogImage: `${BASE_SITE_URL}/images/safety-waterproof-tarpaulin.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Waterproof Tarpaulin Cargo Protection & FAQs',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'FAQ', item: `${BASE_SITE_URL}/faq/` },
    ],
    faqs: MAIN_FAQS,
    expectedText: 'Frequently Asked Questions',
  },
  {
    path: '/about',
    outputFile: 'about/index.html',
    title: 'About Us & Contact Details | Warraich Goods',
    description:
      'Warraich Goods Transport Company, based at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, Faisalabad, serving Pakistan since 2008.',
    canonicalUrl: `${BASE_SITE_URL}/about/`,
    ogTitle: 'About Us & Contact Details | Warraich Goods',
    ogDescription:
      'Warraich Goods Transport Company, based at Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300, Faisalabad, serving Pakistan since 2008.',
    ogImage: `${BASE_SITE_URL}/images/proprietor-zahdan-nasar-warraich.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 320,
    ogImageHeight: 427,
    ogImageAlt: 'Zahdan Nasar Warraich - Proprietor of Warraich Goods Transport Company',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'About Us', item: `${BASE_SITE_URL}/about/` },
    ],
    expectedText: 'Zahdan Nasar Warraich',
  },
  {
    path: '/verify',
    outputFile: 'verify/index.html',
    title: 'Bilty Verification | Warraich Goods',
    description:
      'Verify your official bilty receipt and consignment details online with Warraich Goods Transport Company. Phone: 0300-5370443.',
    canonicalUrl: `${BASE_SITE_URL}/verify/`,
    ogTitle: 'Bilty Verification | Warraich Goods',
    ogDescription:
      'Verify your official bilty receipt and consignment details online with Warraich Goods Transport Company. Phone: 0300-5370443.',
    ogImage: `${BASE_SITE_URL}/images/trip-3-scale-slip-signed-bilty.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 600,
    ogImageHeight: 450,
    ogImageAlt: 'Official Written Bilty & Computer Weighbridge Slip Verification',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Verify Bilty', item: `${BASE_SITE_URL}/verify/` },
    ],
    expectedText: 'Verify Official Bilty Record',
  },
  {
    path: '/privacy-policy',
    outputFile: 'privacy-policy/index.html',
    title: 'Privacy Policy | Warraich Goods',
    description:
      'Read how Warraich Goods Transport Company protects customer contact data, bilty privacy, and cookie preferences. NTN 7779394-1.',
    canonicalUrl: `${BASE_SITE_URL}/privacy-policy/`,
    ogTitle: 'Privacy Policy | Warraich Goods',
    ogDescription:
      'Read how Warraich Goods Transport Company protects customer contact data, bilty privacy, and cookie preferences. NTN 7779394-1.',
    ogImage: `${BASE_SITE_URL}/images/logo.png`,
    ogImageType: 'image/png',
    ogImageWidth: 503,
    ogImageHeight: 496,
    ogImageAlt: 'Warraich Goods Transport Company Privacy Policy',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Privacy Policy', item: `${BASE_SITE_URL}/privacy-policy/` },
    ],
    expectedText: 'Privacy & Data Protection Policy',
  },
  {
    path: '/terms',
    outputFile: 'terms/index.html',
    title: 'Terms & Conditions | Warraich Goods',
    description:
      'Review Warraich Goods Transport Company terms for dedicated FTL truck booking, written bilty receipts, weighbridge slips, and invoices.',
    canonicalUrl: `${BASE_SITE_URL}/terms/`,
    ogTitle: 'Terms & Conditions | Warraich Goods',
    ogDescription:
      'Review Warraich Goods Transport Company terms for dedicated FTL truck booking, written bilty receipts, weighbridge slips, and invoices.',
    ogImage: `${BASE_SITE_URL}/images/logo.png`,
    ogImageType: 'image/png',
    ogImageWidth: 503,
    ogImageHeight: 496,
    ogImageAlt: 'Warraich Goods Transport Company Terms & Conditions',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Terms & Conditions', item: `${BASE_SITE_URL}/terms/` },
    ],
    expectedText: 'Commercial Freight Terms & Conditions',
  },
  {
    path: '/contact',
    outputFile: 'contact/index.html',
    title: 'Contact Us | Warraich Goods Transport Samundri',
    description:
      'Contact Warraich Goods Transport Company in Samundri: call, WhatsApp, email, office address and hours for dedicated full-truck booking across Pakistan.',
    canonicalUrl: `${BASE_SITE_URL}/contact/`,
    ogTitle: 'Contact Us | Warraich Goods Transport Samundri',
    ogDescription:
      'Contact Warraich Goods Transport Company in Samundri: call, WhatsApp, email, office address and hours for dedicated full-truck booking across Pakistan.',
    ogImage: `${BASE_SITE_URL}/images/logo.png`,
    ogImageType: 'image/png',
    ogImageWidth: 503,
    ogImageHeight: 496,
    ogImageAlt: 'Contact Warraich Goods Transport Company',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Contact', item: `${BASE_SITE_URL}/contact/` },
    ],
    expectedText: 'Contact Warraich Goods',
  },
  {
    path: '/motorway-road-conditions-pakistan',
    outputFile: 'motorway-road-conditions-pakistan/index.html',
    title: 'Motorway & Road Conditions Pakistan | موٹروے صورتحال',
    description:
      'Motorway & road conditions Pakistan: official NHMP status, M-3/M-4 fog risk, news alerts and freight impact before dispatch. Helpline 130.',
    canonicalUrl: `${BASE_SITE_URL}/motorway-road-conditions-pakistan/`,
    ogTitle: 'Motorway & Road Conditions Pakistan | موٹروے صورتحال',
    ogDescription:
      'Motorway & road conditions Pakistan: official NHMP status, M-3/M-4 fog risk, news alerts and freight impact before dispatch. Helpline 130.',
    ogImage: `${BASE_SITE_URL}/images/workflow-motorway-corridor.webp`,
    ogImageType: 'image/webp',
    ogImageWidth: 720,
    ogImageHeight: 402,
    ogImageAlt: 'Motorway and road conditions in Pakistan for freight dispatch',
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      {
        name: 'Motorway & Road Conditions',
        item: `${BASE_SITE_URL}/motorway-road-conditions-pakistan/`,
      },
    ],
    faqs: [
      {
        q: 'How do I check if the motorway is closed due to fog in Pakistan?',
        a: 'Check the official NHMP travel advisory at nhmp.gov.pk/travel-advisory or call helpline 130. This page also shows verified official status when published, METAR fog-risk sensors and Geo News alerts, clearly labelled by source.',
      },
      {
        q: 'Is METAR fog risk the same as an official motorway closure?',
        a: 'No. METAR shows airport ground visibility near a corridor (for example Faisalabad/Samundri for M-3/M-4). It is a fog-risk signal only; only NHMP announces closures and reopenings.',
      },
      {
        q: 'What should a loaded truck do in dense fog?',
        a: 'Confirm status on 130 before entering the motorway, delay dispatch where possible, keep lights on, double following distance, secure tarpaulin and load, and share live location with the receiver.',
      },
    ],
    expectedText: 'Motorway & Road Conditions Pakistan',
  },
];

const CORRIDOR_ROUTES: RouteConfig[] = CORRIDOR_SEO_PAGES.map((c) => {
  const imgMeta = IMAGE_METADATA_MAP[c.image] || { type: 'image/webp', width: 720, height: 402 };
  const routeUrl = `${BASE_SITE_URL}/${c.slug}/`;
  return {
    path: c.path,
    outputFile: `${c.slug}/index.html`,
    title: c.metaTitle,
    description: c.metaDescription,
    canonicalUrl: routeUrl,
    ogTitle: c.metaTitle,
    ogDescription: c.metaDescription,
    ogImage: `${BASE_SITE_URL}/${c.image}`,
    ogImageType: imgMeta.type,
    ogImageWidth: imgMeta.width,
    ogImageHeight: imgMeta.height,
    ogImageAlt: c.imageAltEn,
    breadcrumbList: [
      { name: 'Home', item: `${BASE_SITE_URL}/` },
      { name: 'Service Areas', item: `${BASE_SITE_URL}/service-areas/` },
      { name: c.shortLinkLabelEn, item: routeUrl },
    ],
    faqs: c.faqs.map((f) => ({ q: f.questionEn, a: f.answerEn })),
    expectedText: c.expectedText,
  };
});

const ROUTES: RouteConfig[] = [...CORE_ROUTES, ...CORRIDOR_ROUTES];

function escapeAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function prerender() {
  const distDir = path.resolve(__dirname, '../dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found at ${templatePath}. Please run vite build first.`);
  }

  // Load the built template HTML and keep the fingerprinted external stylesheet cached across routes
  // (reduces each prerendered HTML page by ~127 KB while normalizing font URLs inside the emitted CSS).
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const stylesheetMatch = templateHtml.match(
    /<link\s+rel=["']stylesheet["'][^>]*href=["'](\.\/assets\/[^"']+\.css)["'][^>]*>/i
  );
  if (stylesheetMatch) {
    const cssRelPath = stylesheetMatch[1].replace(/^\.\//, '');
    const cssAbsPath = path.join(distDir, cssRelPath);
    if (fs.existsSync(cssAbsPath)) {
      const normalizedCss = fs
        .readFileSync(cssAbsPath, 'utf-8')
        .replace(/url\(\s*(['"]?)(?:\.\.\/|\.\/)fonts\//g, 'url($1/fonts/');
      fs.writeFileSync(cssAbsPath, normalizedCss, 'utf-8');
    }
  }

  console.log('🚀 Starting multi-page static pre-rendering for Warraich Goods Transport Company...');

  const seenTitles = new Set<string>();
  for (const route of ROUTES) {
    if (route.title.length > 60) {
      throw new Error(
        `Route ${route.path} title exceeds 60 chars (${route.title.length}): "${route.title}"`
      );
    }
    if (seenTitles.has(route.title)) {
      throw new Error(`Duplicate route title detected: "${route.title}"`);
    }
    seenTitles.add(route.title);
    const clientSeo = SEO_METADATA_MAP[route.path];
    if (!clientSeo || clientSeo.titleEn !== route.title) {
      throw new Error(
        `Client SEO_METADATA_MAP mismatch for ${route.path}: client="${clientSeo?.titleEn}" vs ssr="${route.title}"`
      );
    }
    if (clientSeo.descriptionEn !== route.description || route.ogDescription !== route.description) {
      throw new Error(
        `SEO description mismatch for ${route.path}: client="${clientSeo.descriptionEn}" vs ssr="${route.description}"`
      );
    }
    if (clientSeo.canonicalUrl !== route.canonicalUrl) {
      throw new Error(`Canonical mismatch for ${route.path}`);
    }
    const isSubfolder = route.path !== '/';
    const targetFilePath = path.join(distDir, route.outputFile);
    const targetDir = path.dirname(targetFilePath);

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const routerLocation = route.path;

    // Render the React application for this specific route
    const appHtml = renderToString(
      <StaticRouter basename={SITE_BASENAME} location={routerLocation}>
        <LanguageProvider>
          <App ssrPages={SSR_PAGES} />
        </LanguageProvider>
      </StaticRouter>
    );

    let pageHtml = templateHtml;

    // 1. Inject rendered component markup into the root div
    if (pageHtml.includes('<div id="root"></div>')) {
      pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    } else if (pageHtml.includes('<div id="root">')) {
      pageHtml = pageHtml.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${appHtml}</div>`);
    } else {
      throw new Error(`Target container <div id="root"> not found for route ${route.path}`);
    }

    // 2. Replace Page Title
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);

    // 3. Replace Meta Description
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    );

    // 4. Replace Canonical Link & hreflang
    pageHtml = pageHtml.replace(
      /<link\s+rel=["']canonical["']\s+href=["'][\s\S]*?["']\s*\/?>/i,
      `<link rel="canonical" href="${route.canonicalUrl}" />`
    );
    pageHtml = pageHtml.replace(
      /<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'][\s\S]*?["']\s*\/?>/i,
      `<link rel="alternate" hreflang="en" href="${route.canonicalUrl}" />`
    );
    pageHtml = pageHtml.replace(
      /<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'][\s\S]*?["']\s*\/?>/i,
      `<link rel="alternate" hreflang="x-default" href="${route.canonicalUrl}" />`
    );

    // 5. Replace Open Graph Tags (including per-route dedicated og:image)
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:title" content="${escapeAttr(route.ogTitle)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:description" content="${escapeAttr(route.ogDescription)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:url" content="${route.canonicalUrl}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image" content="${route.ogImage}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:image:secure_url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image:secure_url" content="${route.ogImage}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:image:type["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image:type" content="${route.ogImageType}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:image:width["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image:width" content="${route.ogImageWidth}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:image:height["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image:height" content="${route.ogImageHeight}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+property=["']og:image:alt["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta property="og:image:alt" content="${escapeAttr(route.ogImageAlt)}" />`
    );

    // 6. Replace Twitter Tags
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']twitter:title["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeAttr(route.ogTitle)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']twitter:description["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeAttr(route.ogDescription)}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']twitter:url["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:url" content="${route.canonicalUrl}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']twitter:image["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:image" content="${route.ogImage}" />`
    );
    pageHtml = pageHtml.replace(
      /<meta\s+name=["']twitter:image:alt["']\s+content=["'][\s\S]*?["']\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${escapeAttr(route.ogImageAlt)}" />`
    );

    // 7. Inject Route-Specific Schema.org JSON-LD Graph (Organization, Person, LocalBusiness, WebSite, WebPage, BreadcrumbList, FAQPage, Fleet ItemList)
    const schemaObj = buildSchemaGraph({
      path: route.path,
      language: 'en',
      seo: clientSeo,
      breadcrumbs: route.breadcrumbList,
      faqs: route.faqs,
    });
    pageHtml = pageHtml.replace(
      /<script(?:\s+id=["']structured-data-jsonld["'])?\s+type=["']application\/ld\+json["'](?:\s+id=["']structured-data-jsonld["'])?>([\s\S]*?)<\/script>/i,
      `<script id="structured-data-jsonld" type="application/ld+json">\n    ${JSON.stringify(schemaObj, null, 2)}\n    </script>`
    );

    // 8. Fix relative paths for subfolder routes (dist/*/index.html needs ../) and omit Home-only manual hero preload
    if (isSubfolder) {
      pageHtml = pageHtml.replace(/<link\s+rel=["']preload["']\s+as=["']image["']\s+href=["']\.\/videos\/hero-poster\.jpg["']\s+fetchpriority=["']high["']\s*\/?>\s*/i, '');
      pageHtml = pageHtml.replace(/href="\.\/assets\//g, 'href="../assets/');
      pageHtml = pageHtml.replace(/src="\.\/assets\//g, 'src="../assets/');
      pageHtml = pageHtml.replace(/href="\.\/fonts\//g, 'href="../fonts/');
      pageHtml = pageHtml.replace(/src="\.\/fonts\//g, 'src="../fonts/');
      pageHtml = pageHtml.replace(/href="\.\/(favicon[^"]*|apple-touch-icon\.png)/g, 'href="../$1');
      pageHtml = pageHtml.replace(/(^|["',\s(;])\.\/images\//g, '$1../images/');
      pageHtml = pageHtml.replace(/(^|["',\s(;])\.\/videos\//g, '$1../videos/');
    }

    // 8b. Deduplicate any identical <link rel="preload" ... href="..."> tags (e.g. manual Home preload + React 19 SSR hoisted preload)
    const seenPreloadHrefs = new Set<string>();
    pageHtml = pageHtml.replace(/<link\b[^>]*rel=["']preload["'][^>]*>/gi, (tag) => {
      const hrefMatch = tag.match(/\bhref=["']([^"']+)["']/i);
      if (!hrefMatch) return tag;
      const hrefKey = hrefMatch[1];
      if (seenPreloadHrefs.has(hrefKey)) return '';
      seenPreloadHrefs.add(hrefKey);
      return tag;
    });

    fs.writeFileSync(targetFilePath, pageHtml, 'utf-8');

    // Automated SEO & Indexability Audit Gate
    if (!/name=["']robots["']\s+content=["']index,\s*follow/i.test(pageHtml)) {
      throw new Error(`SEO Audit Failed [${route.path}]: missing index, follow robots directive`);
    }
    if (!pageHtml.includes(`<link rel="canonical" href="${route.canonicalUrl}" />`)) {
      throw new Error(`SEO Audit Failed [${route.path}]: canonical mismatch (${route.canonicalUrl})`);
    }
    const ldJsonMatch = pageHtml.match(/<script id="structured-data-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!ldJsonMatch) {
      throw new Error(`SEO Audit Failed [${route.path}]: missing structured-data-jsonld`);
    }
    const ldBytes = Buffer.byteLength(ldJsonMatch[1], 'utf8');
    if (ldBytes > 15360) {
      throw new Error(`SEO Audit Failed [${route.path}]: bloated JSON-LD (${ldBytes} bytes > 15360 limit)`);
    }
    const parsedLd = JSON.parse(ldJsonMatch[1]);
    if (route.path === '/' && Array.isArray(parsedLd['@graph']) && parsedLd['@graph'].some((n: Record<string, unknown>) => n['@type'] === 'BreadcrumbList')) {
      throw new Error(`SEO Audit Failed [/]: homepage must not emit sibling-page BreadcrumbList`);
    }
    const githubIoAnchors = pageHtml.match(/<a\b[^>]*href=["'][^"']*github\.io[^"']*["'][^>]*>/gi) || [];
    for (const anchor of githubIoAnchors) {
      if (!/\brel=["'][^"']*\bnofollow\b[^"']*["']/i.test(anchor)) {
        throw new Error(`SEO Audit Failed [${route.path}]: github.io anchor missing rel="nofollow": ${anchor}`);
      }
    }

    const readableHtml = pageHtml
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
    if (!readableHtml.includes(route.expectedText)) {
      throw new Error(
        `Prerender assertion failed [${route.path}]: expected text not found: "${route.expectedText}"`
      );
    }
    const bannedHits = findBanned(pageHtml) as string[];
    if (bannedHits.length) {
      throw new Error(`Banned-pattern gate failed [${route.path}]: ${bannedHits.join(', ')}`);
    }
    // Internal link check: every root-relative page link must be a real route.
    const routePaths = new Set(ROUTES.map((r) => (r.path === '/' ? '/' : `${r.path}/`)));
    const internalHrefs = pageHtml.match(/href="\/[^"#?]*\/?(?:[?#][^"]*)?"/g) || [];
    for (const raw of internalHrefs) {
      const href = raw.slice(6, -1).split(/[?#]/)[0];
      if (!href || href === '/') continue;
      if (/\.(png|jpg|jpeg|webp|svg|ico|css|js|txt|xml|woff2?)$/i.test(href)) continue;
      if (href.startsWith('/images/') || href.startsWith('/assets/') || href.startsWith('/fonts/') || href.startsWith('/videos/')) continue;
      const normalized = href.endsWith('/') ? href : `${href}/`;
      if (!routePaths.has(normalized)) {
        throw new Error(`Dead internal link on ${route.path}: ${href}`);
      }
    }
    console.log(`✅ Pre-rendered route [${route.path}] -> ${route.outputFile}`);
    console.log(`   - Title (${route.title.length}/60): "${route.title}"`);
    console.log(`   - JSON-LD: ${(ldBytes / 1024).toFixed(2)} KB | HTML: ${(pageHtml.length / 1024).toFixed(2)} KB`);
    console.log(`   - Verified content present: true`);
  }

  // Create a dedicated noindex 404.html so unknown GitHub Pages URLs never duplicate the homepage HTML
  const notFoundPath = path.join(distDir, '404.html');
  const notFoundHtml = `<!doctype html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>404 Page Not Found | Warraich Goods</title>
    <meta name="robots" content="noindex, nofollow" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <style>
      body { margin: 0; padding-bottom: 76px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f8fafc; color: #0f172a; display: flex; min-height: 100vh; align-items: center; justify-content: center; padding: 24px; }
      .card { max-width: 560px; width: 100%; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06); }
      .badge { display: inline-block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #b45309; background: #fef3c7; padding: 4px 10px; border-radius: 6px; margin-bottom: 12px; }
      h1 { margin: 0 0 12px; font-size: 28px; line-height: 1.2; color: #0f172a; }
      p { margin: 0 0 20px; font-size: 15px; line-height: 1.6; color: #475569; }
      .links { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px; }
      a.btn { display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box; padding: 10px 16px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; }
      a.primary { background: #0f172a; color: #ffffff; }
      a.secondary { background: #f1f5f9; color: #0f172a; border: 1px solid #cbd5e1; }
      .contact { font-size: 13px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 16px; }
      header.top { position: fixed; top: 0; left: 0; right: 0; background: #ffffff; border-bottom: 1px solid #e2e8f0; padding: 12px 20px; font-weight: 800; }
      header.top a { color: #0f172a; text-decoration: none; display: inline-flex; align-items: center; min-height: 44px; }
      nav.stickybar { position: fixed; bottom: 0; left: 0; right: 0; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; padding: 8px; background: #ffffff; border-top: 1px solid #e2e8f0; }
      nav.stickybar a { display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 10px; font-weight: 800; font-size: 13px; text-decoration: none; }
      nav.stickybar a.call { background: #0f172a; color: #ffffff; }
      nav.stickybar a.wa { background: #25d366; color: #0f172a; }
      nav.stickybar a.quote { background: #f59e0b; color: #0f172a; }
    </style>
  </head>
  <body>
    <header class="top"><a href="${BASE_SITE_URL}/">Warraich Goods Transport Company</a></header>
    <main class="card">
      <div class="badge">404 — Page Not Found</div>
      <h1>This page could not be found</h1>
      <p>The requested URL on Warraich Goods Transport Company does not exist or may have moved. Visit our main dispatch pages below.</p>
      <nav class="links" aria-label="Primary Navigation">
        <a class="btn primary" href="${BASE_SITE_URL}/">Home</a>
        <a class="btn secondary" href="${BASE_SITE_URL}/fleet/">Our Trucks</a>
        <a class="btn secondary" href="${BASE_SITE_URL}/booking/">Rates &amp; Booking</a>
        <a class="btn secondary" href="${BASE_SITE_URL}/service-areas/">Service Areas</a>
        <a class="btn secondary" href="${BASE_SITE_URL}/faq/">FAQs</a>
        <a class="btn secondary" href="${BASE_SITE_URL}/contact/">Contact</a>
      </nav>
      <div class="contact">
        Warraich Goods Transport Company · Okara - Faisalabad Rd, near 466 Chowk, Ashrafabad, Samundri 37300 · Office: Mon–Sun 9:00 AM – 6:00 PM · 0300-5370443
      </div>
    </main>
    <nav class="stickybar" aria-label="Quick actions">
      <a class="call" href="tel:+923005370443">Call</a>
      <a class="wa" href="https://wa.me/923005370443" target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a class="quote" href="${BASE_SITE_URL}/booking/">Get Quote</a>
    </nav>
  </body>
</html>
`;
  fs.writeFileSync(notFoundPath, notFoundHtml, 'utf-8');
  console.log('   - Created dedicated noindex dist/404.html');

  // Ensure images folder is explicitly synced from public/images to dist/images
  const publicImagesDir = path.resolve(__dirname, '../public/images');
  const distImagesDir = path.join(distDir, 'images');

  if (fs.existsSync(publicImagesDir)) {
    fs.mkdirSync(distImagesDir, { recursive: true });
    const imageFiles = fs.readdirSync(publicImagesDir);
    for (const imageFile of imageFiles) {
      const srcImg = path.join(publicImagesDir, imageFile);
      if (fs.statSync(srcImg).isFile()) {
        fs.copyFileSync(srcImg, path.join(distImagesDir, imageFile));
      }
    }
    console.log(`   - Synced ${imageFiles.length} image files to dist/images/`);
  }

  // Ensure single canonical fonts folder is synced to dist/fonts (avoids duplicate dist/assets/fonts copy)
  const publicFontsDir = path.resolve(__dirname, '../public/fonts');
  const distFontsDir = path.join(distDir, 'fonts');

  if (fs.existsSync(publicFontsDir)) {
    fs.mkdirSync(distFontsDir, { recursive: true });
    const fontFiles = fs.readdirSync(publicFontsDir);
    for (const fontFile of fontFiles) {
      const srcFont = path.join(publicFontsDir, fontFile);
      if (fs.statSync(srcFont).isFile()) {
        fs.copyFileSync(srcFont, path.join(distFontsDir, fontFile));
        console.log(`   - Synced font ${fontFile} to dist/fonts/`);
      }
    }
  }

  // Ensure videos folder is explicitly synced from public/videos to dist/videos
  const publicVideosDir = path.resolve(__dirname, '../public/videos');
  const distVideosDir = path.join(distDir, 'videos');

  if (fs.existsSync(publicVideosDir)) {
    fs.mkdirSync(distVideosDir, { recursive: true });
    const videoFiles = fs.readdirSync(publicVideosDir);
    for (const videoFile of videoFiles) {
      const srcVideo = path.join(publicVideosDir, videoFile);
      if (fs.statSync(srcVideo).isFile()) {
        fs.copyFileSync(srcVideo, path.join(distVideosDir, videoFile));
      }
    }
    console.log(`   - Synced ${videoFiles.length} video asset files to dist/videos/`);
  }

  // Ensure critical server config, icons, and SEO files are guaranteed present in dist
  const filesToSync = [
    '.nojekyll',
    '.htaccess',
    '_headers',
    'CNAME',
    'robots.txt',
    'llms.txt',
    'sw.js',
    '4f8a2e9c7d1b6305a4e8c2f19b7d306e.txt',
    'favicon.ico',
    'favicon.png',
    'favicon-48x48.png',
    'favicon-192x192.png',
    'apple-touch-icon.png',
  ];
  for (const file of filesToSync) {
    const srcPath = path.resolve(__dirname, `../public/${file}`);
    const destPath = path.join(distDir, file);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`   - Synced ${file} to dist/`);
    }
  }

  // Legacy URL redirect stubs (GitHub Pages has no server redirects).
  // Old dedicated-page/sitemap URLs found 404ing in the 2026-12-31 mobile
  // audit point at the closest live route; noindex + canonical to target.
  const LEGACY_REDIRECTS: Record<string, string> = {
    'samundri-truck-rental': '/fleet/',
    'house-shifting-faisalabad-samundri': '/services/',
    'goods-transport-faisalabad-lahore': '/lahore-to-samundri/',
    'goods-transport-faisalabad-karachi': '/karachi-to-samundri/',
    'goods-transport-samundri-lahore': '/lahore-to-samundri/',
    'goods-transport-samundri-multan': '/multan-to-samundri/',
    'goods-transport-samundri-karachi': '/karachi-to-samundri/',
    faqs: '/faq/',
    'services/house-shifting': '/services/',
    'goods-transport-samundri': '/service-areas/',
  };
  for (const [legacyPath, targetPath] of Object.entries(LEGACY_REDIRECTS)) {
    const targetUrl = `${BASE_SITE_URL}${targetPath}`;
    const redirectHtml = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<meta name="robots" content="noindex, follow" />
<link rel="canonical" href="${targetUrl}" />
<meta http-equiv="refresh" content="0; url=${targetUrl}" />
<title>Redirecting | Warraich Goods</title></head>
<body><p>This page has moved. <a href="${targetUrl}">Continue to ${targetUrl}</a></p>
<script>window.location.replace(${JSON.stringify(targetUrl)});</script>
</body></html>
`;
    const outPath = path.join(distDir, legacyPath, 'index.html');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, redirectHtml, 'utf-8');
  }
  console.log(`   - Created ${Object.keys(LEGACY_REDIRECTS).length} legacy redirect stubs`);

  // Generate sitemaps from ALL_SEO_ENTRIES (single source: every indexable
  // route incl. /verify/, /privacy-policy/, /terms/). IndexNow reads the
  // committed public/sitemap.txt, which must list the same URLs.
  const sitemapUrls = ALL_SEO_ENTRIES.map((entry) => entry.canonicalUrl);
  const routeUrls = ROUTES.map((route) => route.canonicalUrl);
  if (
    sitemapUrls.length !== routeUrls.length ||
    sitemapUrls.some((url) => !routeUrls.includes(url))
  ) {
    throw new Error(
      `Sitemap/route mismatch: ${sitemapUrls.length} SEO entries vs ${routeUrls.length} prerender routes`
    );
  }
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...ALL_SEO_ENTRIES.flatMap((entry) => [
      '  <url>',
      `    <loc>${entry.canonicalUrl}</loc>`,
      '    <image:image>',
      `      <image:loc>${entry.ogImage}</image:loc>`,
      `      <image:title>${escapeAttr(entry.ogImageAlt)}</image:title>`,
      '    </image:image>',
      '  </url>',
    ]),
    '</urlset>',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap.txt'), `${sitemapUrls.join('\n')}\n`, 'utf-8');
  const committedSitemapTxt = fs
    .readFileSync(path.resolve(__dirname, '../public/sitemap.txt'), 'utf-8')
    .split(/\r?\n/)
    .map((u) => u.trim())
    .filter(Boolean);
  if (
    committedSitemapTxt.length !== sitemapUrls.length ||
    committedSitemapTxt.some((url) => !sitemapUrls.includes(url))
  ) {
    throw new Error('public/sitemap.txt is out of sync with ALL_SEO_ENTRIES; regenerate it');
  }
  const distAistudioDir = path.join(distDir, 'assets', 'aistudio');
  if (fs.existsSync(distAistudioDir)) {
    const reportFiles = fs
      .readdirSync(distAistudioDir)
      .filter((f) => /\.(html?|md|txt|json|xml|csv)$/i.test(f));
    if (reportFiles.length > 0) {
      throw new Error(
        `Internal SEO reports must not be in dist: ${reportFiles.join(', ')}`
      );
    }
  }
  console.log(`   - Generated sitemap.xml/sitemap.txt with ${sitemapUrls.length} URLs from ALL_SEO_ENTRIES`);
  const rootBingAuthSrc = path.resolve(__dirname, '../BingSiteAuth.xml');
  if (fs.existsSync(rootBingAuthSrc)) {
    fs.copyFileSync(rootBingAuthSrc, path.join(distDir, 'BingSiteAuth.xml'));
    console.log('   - Synced root BingSiteAuth.xml to dist/BingSiteAuth.xml');
  }
  const projectRoot = path.resolve(__dirname, '..');
  for (const entry of fs.readdirSync(projectRoot)) {
    if (/^yandex_[a-z0-9]+\.html$/i.test(entry)) {
      fs.copyFileSync(path.join(projectRoot, entry), path.join(distDir, entry));
      console.log(`   - Synced root ${entry} to dist/${entry}`);
    }
  }

  if (!notFoundHtml.includes('noindex, nofollow')) {
    throw new Error('SEO Audit Failed [404.html]: missing noindex, nofollow');
  }
  console.log(`🎉 All ${ROUTES.length} routes passed SEO audit and prerendered cleanly!`);
}

prerender().catch((err) => {
  console.error('❌ Static pre-rendering error:', err);
  process.exit(1);
});
