/**
 * Road-conditions data layer for /motorway-road-conditions-pakistan/.
 *
 * Three clearly separated sources (never blended into one claim):
 *  1. Official status — Firestore `publicRoadConditions/current`, written only
 *     by the Driver Dost Munshi road job (Phase 2 runner) from an official
 *     source. Public get-only; see FIRESTORE_SECURITY_RULES.md. Until the
 *     runner + rules are live this read fails/empties and the page shows its
 *     graceful fallback pointing to NHMP / helpline 130.
 *  2. Fog / visibility RISK — browser-side ICAO METAR ground stations (same
 *     stations/feed as Driver Dost `src/utils/motorwayAdvisory.ts`). This is
 *     a visibility risk signal only, never an official closure.
 *  3. News alerts — Geo News RSS motorway/fog headlines. News, not official.
 *
 * No secrets here: Firebase web config comes from the existing build-time
 * VITE_FIREBASE_* env vars (see src/lib/firebase.ts); METAR/Geo are public
 * feeds. Every fetch is time-boxed and fails soft.
 */

import { getFirestoreDb, isFirebaseConfigured } from './firebase';

export const NHMP_ADVISORY_URL = 'https://nhmp.gov.pk/travel-advisory';
export const NHMP_HELPLINE = '130';
export const ROAD_PAGE_URL =
  'https://warraichgoods.eu.cc/motorway-road-conditions-pakistan/';

/** Active closure/restriction data older than this is shown as stale. */
export const STALE_AFTER_MS = 90 * 60 * 1000;

// ---------------------------------------------------------------------------
// 1. Official status (publicRoadConditions/current)
// ---------------------------------------------------------------------------

export type OfficialRoadStatus =
  | 'open'
  | 'partially_open'
  | 'closed'
  | 'heavy_vehicles_restricted'
  | 'unknown';

/**
 * Allowlisted public fields only — mirrors the Driver Dost Phase 1 schema
 * (PUBLIC_ROAD_FIELDS) and its Firestore rules. Anything else in the
 * document is dropped here before it can reach the UI.
 */
export interface ReportedRoadSource {
  name: string;
  url: string;
  publishedAt: string;
}

export interface OfficialRoadConditions {
  /** 'official' = NHMP-verified; 'reported' = corroborated news, NOT official. Legacy docs without it are official. */
  sourceType: 'official' | 'reported';
  headline?: string;
  reportedSources?: ReportedRoadSource[];
  road: string;
  section: string;
  direction?: string;
  status: OfficialRoadStatus;
  reason?: string;
  heavyVehicleRestriction?: string;
  freightImpact?: string;
  sourceName: string;
  sourceUrl: string;
  officialAt: string;
  lastVerifiedAt: string;
  expiresAt: string;
}

export type OfficialFetchResult =
  | { state: 'ok'; data: OfficialRoadConditions }
  | { state: 'unavailable' };

const OFFICIAL_STATUSES: readonly OfficialRoadStatus[] = [
  'open',
  'partially_open',
  'closed',
  'heavy_vehicles_restricted',
  'unknown',
];

function cleanString(value: unknown, maxLen = 600): string | undefined {
  if (typeof value !== 'string') return undefined;
  const cleaned = value.trim();
  if (!cleaned) return undefined;
  return cleaned.length > maxLen ? cleaned.slice(0, maxLen) : cleaned;
}

/** Parse + allowlist a raw Firestore document. Returns null if unusable. */
export function parseOfficialRoadConditions(
  raw: unknown
): OfficialRoadConditions | null {
  if (!raw || typeof raw !== 'object') return null;
  const d = raw as Record<string, unknown>;
  const road = cleanString(d.road);
  const section = cleanString(d.section);
  const sourceName = cleanString(d.sourceName, 200);
  const sourceUrl = cleanString(d.sourceUrl, 500);
  const officialAt = cleanString(d.officialAt, 64);
  const lastVerifiedAt = cleanString(d.lastVerifiedAt, 64);
  const expiresAt = cleanString(d.expiresAt, 64);
  const status = OFFICIAL_STATUSES.includes(d.status as OfficialRoadStatus)
    ? (d.status as OfficialRoadStatus)
    : null;
  if (
    !road ||
    !section ||
    !sourceName ||
    !sourceUrl ||
    !/^https:\/\//i.test(sourceUrl) ||
    !officialAt ||
    !lastVerifiedAt ||
    !expiresAt ||
    !status
  ) {
    return null;
  }
  const sourceType = d.sourceType === 'reported' ? 'reported' : 'official';
  const reportedSources: ReportedRoadSource[] = [];
  if (sourceType === 'reported' && Array.isArray(d.reportedSources)) {
    for (const item of d.reportedSources.slice(0, 5)) {
      if (!item || typeof item !== 'object') continue;
      const s = item as Record<string, unknown>;
      const name = cleanString(s.name, 120);
      const url = cleanString(s.url, 500);
      const publishedAt = cleanString(s.publishedAt, 64);
      if (name && url && /^https:\/\//i.test(url) && publishedAt && Number.isFinite(Date.parse(publishedAt))) {
        reportedSources.push({ name, url, publishedAt });
      }
    }
    // Reported status without >=2 traceable sources is not shown as current.
    if (reportedSources.length < 2) return null;
  }
  return {
    sourceType,
    headline: cleanString(d.headline, 300),
    reportedSources: sourceType === 'reported' ? reportedSources : undefined,
    road,
    section,
    direction: cleanString(d.direction),
    status,
    reason: cleanString(d.reason),
    heavyVehicleRestriction: cleanString(d.heavyVehicleRestriction),
    freightImpact: cleanString(d.freightImpact),
    sourceName,
    sourceUrl,
    officialAt,
    lastVerifiedAt,
    expiresAt,
  };
}

/**
 * True when an active closure/restriction has not been re-verified within
 * 90 minutes (or has passed its expiry). Open/unknown status is not flagged
 * stale — the page simply shows the last-verified time plainly.
 */
export function isOfficialDataStale(
  data: OfficialRoadConditions,
  nowMs: number = Date.now()
): boolean {
  const expiresMs = Date.parse(data.expiresAt);
  if (Number.isFinite(expiresMs) && nowMs > expiresMs) return true;
  if (data.sourceType === 'reported') {
    // Reported (news-corroborated) data is stale once its oldest source is >3h old.
    const times = (data.reportedSources ?? []).map((s) => Date.parse(s.publishedAt)).filter(Number.isFinite);
    if (times.length < 2) return true;
    return nowMs - Math.min(...times) > 3 * 60 * 60 * 1000;
  }
  const isActiveRestriction =
    data.status === 'closed' ||
    data.status === 'partially_open' ||
    data.status === 'heavy_vehicles_restricted';
  if (!isActiveRestriction) return false;
  const verifiedMs = Date.parse(data.lastVerifiedAt);
  if (!Number.isFinite(verifiedMs)) return true;
  return nowMs - verifiedMs > STALE_AFTER_MS;
}

/**
 * Read the single public document. Config hook: the existing
 * VITE_FIREBASE_* build-time env vars (same hook bilty verification uses).
 * If they are absent, the document does not exist yet, or rules do not yet
 * allow the public get, this resolves to `unavailable` and the page shows
 * its NHMP/130 fallback — it never invents a status.
 */
export async function fetchOfficialRoadConditions(): Promise<OfficialFetchResult> {
  if (!isFirebaseConfigured) return { state: 'unavailable' };
  try {
    const [db, { doc, getDoc }] = await Promise.all([
      getFirestoreDb(),
      import('firebase/firestore'),
    ]);
    if (!db) return { state: 'unavailable' };
    const snap = await getDoc(doc(db, 'publicRoadConditions', 'current'));
    if (!snap.exists()) return { state: 'unavailable' };
    const data = parseOfficialRoadConditions(snap.data());
    return data ? { state: 'ok', data } : { state: 'unavailable' };
  } catch {
    return { state: 'unavailable' };
  }
}

// ---------------------------------------------------------------------------
// 2. METAR fog / visibility risk (browser-side, labelled risk only)
// ---------------------------------------------------------------------------

export type FogSeverity = 'none' | 'mist_caution' | 'dense_fog_alert';

export interface MetarStation {
  icao: string;
  nameEn: string;
  nameUr: string;
  corridors: string;
}

/** M-3/M-4 (Faisalabad/Samundri) first, then the other freight corridors. */
export const METAR_STATIONS: readonly MetarStation[] = [
  { icao: 'OPFA', nameEn: 'Faisalabad / Samundri', nameUr: 'فیصل آباد / سمندری', corridors: 'M-3 · M-4' },
  { icao: 'OPLA', nameEn: 'Lahore', nameUr: 'لاہور', corridors: 'M-2 · M-3 · M-11' },
  { icao: 'OPMT', nameEn: 'Multan', nameUr: 'ملتان', corridors: 'M-4 · M-5' },
  { icao: 'OPIS', nameEn: 'Islamabad / Kallar Kahar', nameUr: 'اسلام آباد / کلر کہار', corridors: 'M-1 · M-2' },
  { icao: 'OPST', nameEn: 'Sialkot / Gujranwala', nameUr: 'سیالکوٹ / گوجرانوالہ', corridors: 'M-11 · N-5 (GT Road)' },
  { icao: 'OPPS', nameEn: 'Peshawar', nameUr: 'پشاور', corridors: 'M-1' },
  { icao: 'OPKC', nameEn: 'Karachi', nameUr: 'کراچی', corridors: 'M-9 · N-5' },
] as const;

export const METAR_FEED_URL =
  'https://metar.vatsim.net/metar.php?id=OPFA,OPLA,OPMT,OPIS,OPST,OPPS,OPKC';

export interface MetarObservation {
  icao: string;
  visibilityMeters: number | null;
  tempC: number | null;
  dewPointC: number | null;
  phenomena: string[];
  fogSeverity: FogSeverity;
  /** Raw METAR time token, e.g. "290430Z" (day + HHMM UTC). */
  obsTimeCode: string;
}

function parseTempToken(token: string): number | null {
  const m = token.match(/^(M?)(\d{2})$/);
  if (!m) return null;
  const val = parseInt(m[2], 10);
  return m[1] === 'M' ? -val : val;
}

/** Parse one METAR line (same rules as Driver Dost motorwayAdvisory). */
export function parseMetarObservation(rawLine: string): MetarObservation | null {
  const line = String(rawLine || '').trim().replace(/^METAR\s+/i, '');
  if (!line) return null;
  const tokens = line.split(/\s+/);
  const icao = tokens[0]?.toUpperCase();
  if (!icao || !/^[A-Z]{4}$/.test(icao)) return null;

  const obsTimeCode = tokens.find((t) => /^\d{6}Z$/.test(t)) || '';
  const mainBody = line.split(/\s+RMK\b|\s+BECMG\b|\s+TEMPO\b/i)[0] || line;
  const mainTokens = mainBody.split(/\s+/);

  let windKmh: number | null = null;
  const windToken = tokens.find((t) => /^(?:\d{3}|VRB)\d{2}(?:G\d{2})?KT$/.test(t));
  if (windToken) {
    const wm = windToken.match(/(?:\d{3}|VRB)(\d{2})/);
    if (wm) windKmh = Math.round(parseInt(wm[1], 10) * 1.852);
  }

  let visibilityMeters: number | null = null;
  if (mainTokens.includes('CAVOK')) {
    visibilityMeters = 10000;
  } else {
    for (const tok of mainTokens.slice(1)) {
      if (/^\d{4}$/.test(tok)) {
        const val = parseInt(tok, 10);
        visibilityMeters = val === 9999 ? 10000 : val;
        break;
      }
      const smFrac = tok.match(/^(\d+)\/(\d+)SM$/);
      if (smFrac) {
        visibilityMeters = Math.round(
          (parseInt(smFrac[1], 10) / Math.max(1, parseInt(smFrac[2], 10))) * 1609.34
        );
        break;
      }
      const smWhole = tok.match(/^(\d+(?:\.\d+)?)SM$/);
      if (smWhole) {
        visibilityMeters = Math.round(parseFloat(smWhole[1]) * 1609.34);
        break;
      }
    }
  }

  const phenomena: string[] = [];
  for (const tok of mainTokens.slice(1)) {
    if (
      /^(?:[+-]|VC)?(?:MI|PR|BC|DR|BL|SH|TS|FZ)?(?:DZ|RA|SN|SG|IC|PL|GR|GS|BR|FG|FU|VA|DU|SA|HZ|SQ|PO|FC|SS|DS)+$/.test(
        tok
      )
    ) {
      phenomena.push(tok);
    }
  }

  let tempC: number | null = null;
  let dewPointC: number | null = null;
  const tdToken = mainTokens.find((t) => /^M?\d{2}\/M?\d{2}$/.test(t));
  if (tdToken) {
    const [tPart, dPart] = tdToken.split('/');
    tempC = parseTempToken(tPart);
    dewPointC = parseTempToken(dPart);
  }

  const hasFog = phenomena.some((p) => p.includes('FG'));
  const hasMistOrHaze = phenomena.some(
    (p) => p.includes('BR') || p.includes('HZ') || p.includes('FU')
  );
  const spread = tempC !== null && dewPointC !== null ? tempC - dewPointC : null;

  let fogSeverity: FogSeverity = 'none';
  if (hasFog || (visibilityMeters !== null && visibilityMeters <= 500)) {
    fogSeverity = 'dense_fog_alert';
  } else if (
    (visibilityMeters !== null && visibilityMeters <= 1500) ||
    (hasMistOrHaze && visibilityMeters !== null && visibilityMeters <= 2500) ||
    (spread !== null &&
      spread <= 2 &&
      (windKmh === null || windKmh <= 10) &&
      (visibilityMeters === null || visibilityMeters <= 3000))
  ) {
    fogSeverity = 'mist_caution';
  }

  return { icao, visibilityMeters, tempC, dewPointC, phenomena, fogSeverity, obsTimeCode };
}

export function parseMetarFeed(
  rawText: string
): Record<string, MetarObservation> {
  const map: Record<string, MetarObservation> = {};
  for (const rawLine of String(rawText || '').split(/\r?\n/)) {
    const parsed = parseMetarObservation(rawLine);
    if (parsed) map[parsed.icao] = parsed;
  }
  return map;
}

/** "290430Z" (04:30 UTC) -> "09:30 PKT" label; empty if unparsable. */
export function formatMetarObsTime(obsTimeCode: string): string {
  const m = obsTimeCode.match(/^\d{2}(\d{2})(\d{2})Z$/);
  if (!m) return '';
  const pktMinutes = (Number(m[1]) * 60 + Number(m[2]) + 5 * 60) % (24 * 60);
  const hh = String(Math.floor(pktMinutes / 60)).padStart(2, '0');
  const mm = String(pktMinutes % 60).padStart(2, '0');
  return `${hh}:${mm} PKT`;
}

/**
 * Age in minutes of a METAR observation code ("DDHHMMZ", UTC), resolved to
 * its most recent occurrence at or before now. Null if unparsable.
 */
export function metarObsAgeMinutes(
  obsTimeCode: string,
  nowMs: number = Date.now()
): number | null {
  const m = obsTimeCode.match(/^(\d{2})(\d{2})(\d{2})Z$/);
  if (!m) return null;
  const day = Number(m[1]);
  const hour = Number(m[2]);
  const minute = Number(m[3]);
  if (day < 1 || day > 31 || hour > 23 || minute > 59) return null;
  const now = new Date(nowMs);
  let candidate = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), day, hour, minute);
  // Day belongs to previous month if it is still in the future.
  if (candidate > nowMs + 15 * 60 * 1000) {
    candidate = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, day, hour, minute);
  }
  if (!Number.isFinite(candidate)) return null;
  return Math.max(0, Math.round((nowMs - candidate) / 60000));
}

/** METAR older than this must not be shown as a current "Visibility OK". */
export const METAR_STALE_MINUTES = 90;

// ---------------------------------------------------------------------------
// 3. Geo News RSS alerts (news only, never official)
// ---------------------------------------------------------------------------

export const GEO_NEWS_RSS_URL = 'https://www.geo.tv/rss/1/1';
const NEWS_MAX_AGE_MS = 8 * 60 * 60 * 1000;

export interface NewsRoadAlert {
  title: string;
  link: string;
  pubDateMs: number;
  kind: 'closed' | 'reopened' | 'advisory';
}

function cleanXmlText(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** Recent motorway fog/closure headlines from Geo RSS (max 5, newest first). */
export function parseGeoNewsRoadAlerts(
  xmlText: string,
  nowMs: number = Date.now()
): NewsRoadAlert[] {
  if (!xmlText || typeof xmlText !== 'string') return [];
  const itemRegex = /<item\b[^>]*>([\s\S]*?)<\/item>/gi;
  const corridorRegex =
    /\b(motorway|motorways|nhmp|m-?1|m-?2|m-?3|m-?4|m-?5|m-?9|m-?11|gt road)\b|موٹروے/i;
  const disruptionRegex =
    /\b(fog|smog|dense fog|closed|closure|shut|blocked|diversion|visibility|reopen|reopened|restored|open for traffic)\b|دھند|بند/i;
  const reopenedRegex = /\b(reopen|reopened|restored|re-open|open for traffic|cleared)\b|کھول دی/i;
  const closedRegex = /\b(closed|closure|shut|blocked|suspended|halted)\b|بند/i;

  const alerts: NewsRoadAlert[] = [];
  let match: RegExpExecArray | null;
  while ((match = itemRegex.exec(xmlText)) !== null) {
    const block = match[1];
    const title = cleanXmlText((block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
    const link = cleanXmlText((block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '');
    const pubDateRaw = cleanXmlText(
      (block.match(/<pubDate\b[^>]*>([\s\S]*?)<\/pubDate>/i) || [])[1] || ''
    );
    const desc = cleanXmlText(
      (block.match(/<description\b[^>]*>([\s\S]*?)<\/description>/i) || [])[1] || ''
    );
    const combined = `${title} ${desc}`;
    if (!title || !corridorRegex.test(combined) || !disruptionRegex.test(combined)) continue;
    const pubDateMs = Date.parse(pubDateRaw);
    if (Number.isFinite(pubDateMs) && nowMs - pubDateMs > NEWS_MAX_AGE_MS) continue;
    alerts.push({
      title,
      link: /^https:\/\//i.test(link) ? link : NHMP_ADVISORY_URL,
      pubDateMs: Number.isFinite(pubDateMs) ? pubDateMs : nowMs,
      kind: reopenedRegex.test(combined)
        ? 'reopened'
        : closedRegex.test(combined)
          ? 'closed'
          : 'advisory',
    });
  }
  alerts.sort((a, b) => b.pubDateMs - a.pubDateMs);
  return alerts.slice(0, 5);
}

// ---------------------------------------------------------------------------
// Shared fetch/format helpers
// ---------------------------------------------------------------------------

async function fetchTextWithTimeout(url: string, timeoutMs = 6000): Promise<string | null> {
  try {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tid = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const resp = await fetch(url, { cache: 'no-store', signal: controller?.signal });
      if (!resp.ok) return null;
      return await resp.text();
    } finally {
      if (tid) clearTimeout(tid);
    }
  } catch {
    return null;
  }
}

export async function fetchMetarObservations(): Promise<
  Record<string, MetarObservation> | null
> {
  const text = await fetchTextWithTimeout(METAR_FEED_URL);
  if (!text) return null;
  const map = parseMetarFeed(text);
  return Object.keys(map).length > 0 ? map : null;
}

export async function fetchGeoRoadAlerts(): Promise<NewsRoadAlert[] | null> {
  const text = await fetchTextWithTimeout(GEO_NEWS_RSS_URL);
  if (!text) return null;
  return parseGeoNewsRoadAlerts(text);
}

/** Format an ISO/ms time in Pakistan time for display. '' if invalid. */
export function formatPktTime(value: string | number, isUrdu: boolean): string {
  const ms = typeof value === 'number' ? value : Date.parse(value);
  if (!Number.isFinite(ms)) return '';
  try {
    return new Intl.DateTimeFormat(isUrdu ? 'ur-PK' : 'en-PK', {
      timeZone: 'Asia/Karachi',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toISOString();
  }
}
