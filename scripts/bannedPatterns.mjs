// Banned public-copy patterns (Phase 1 gate). This file is the ONLY place
// these strings may appear in the repo; check-banned.mjs and the prerender
// assertions exclude/ignore this gate definition itself.
export const BANNED_PATTERNS = [
  { label: 'radius pickup wording (EN)', regex: /50\s?km/i },
  { label: 'radius pickup wording (UR)', regex: /50\s?کلومیٹر/ },
  { label: 'radius anchor', regex: /samundri-50km-radius/i },
  { label: 'radius schema', regex: /GeoCircle|geoRadius|SAMUNDRI_SERVICE_RADIUS|SAMUNDRI_50KM/ },
  { label: 'overstated Bedford capacity', regex: /28\+|Bedford 28|28\s?ٹن/ },
  { label: 'understated Sample capacity', regex: /Sample \(16|سیمپل \(16|16\s?ٹن سیمپل/ },
  { label: 'wrong Urdu spelling Mureed Wala', regex: /مریدوالا|مریدوالہ/ },
  { label: 'wrong Urdu spelling Khiderwala', regex: /خدر والا|خدروالا|کھدروالا/ },
  { label: 'price-expectation wording', regex: /discounted backhaul|instant firm quote|immediate quote|quick quote|quotes lowest|clear rate right away/i },
  { label: 'price-expectation wording (UR)', regex: /فوری کوٹ|فوری کرایہ/ },
  { label: 'internal SEO reports in public', regex: /assets\/aistudio/ },
];

export function findBanned(text) {
  return BANNED_PATTERNS.filter(({ regex }) => regex.test(text)).map(({ label }) => label);
}
