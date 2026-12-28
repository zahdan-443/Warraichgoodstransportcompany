import { GOODS_TYPES, isValidCityId, isValidGoodsTypeId, isValidVehicleId } from '../data/companyData';

export interface BookingPreselection {
  originId?: string;
  destinationId?: string;
  vehicleId?: string;
  goodsTypeId?: string;
  backhaul?: boolean;
}

/** Build a shareable booking URL. Query params are the primary preselection
 * channel (survives new tab/share); router state remains a fallback. */
export function buildBookingUrl(selection: BookingPreselection = {}): string {
  const params = new URLSearchParams();
  if (isValidCityId(selection.originId)) params.set('from', selection.originId);
  if (isValidCityId(selection.destinationId)) params.set('to', selection.destinationId);
  if (isValidVehicleId(selection.vehicleId)) params.set('vehicle', selection.vehicleId);
  if (isValidGoodsTypeId(selection.goodsTypeId)) params.set('goods', selection.goodsTypeId);
  if (selection.backhaul) params.set('backhaul', '1');
  const query = params.toString();
  return query ? `/booking/?${query}` : '/booking/';
}

const LEGACY_GOODS_LABELS: Record<string, string> = {
  industrial: 'industrial',
  'industrial / factory load': 'industrial',
  'factory / industrial': 'industrial',
  textile: 'industrial',
  'home shifting': 'household',
  household: 'household',
  'office relocation': 'office',
  office: 'office',
  agri: 'agri',
  agricultural: 'agri',
  machinery: 'machinery',
  construction: 'construction',
  general: 'general',
};

/** Resolve a goods value that may be an ID (current) or a legacy display
 * label / ?cargo= value (old links) to a GOODS_TYPES id, or undefined. */
export function resolveGoodsTypeId(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  const raw = value.trim();
  if (GOODS_TYPES.some((g) => g.id === raw)) return raw;
  const lower = raw.toLowerCase();
  if (LEGACY_GOODS_LABELS[lower]) return LEGACY_GOODS_LABELS[lower];
  const byLabel = GOODS_TYPES.find(
    (g) => g.en.toLowerCase() === lower || g.urdu === raw
  );
  if (byLabel) return byLabel.id;
  if (lower.includes('household') || lower.includes('home shifting') || raw.includes('گھریلو')) return 'household';
  if (lower.includes('office') || raw.includes('دفتری')) return 'office';
  if (lower.includes('industrial') || lower.includes('factory') || lower.includes('textile')) return 'industrial';
  if (lower.includes('machinery')) return 'machinery';
  if (lower.includes('construction') || lower.includes('steel')) return 'construction';
  if (lower.includes('agri')) return 'agri';
  return undefined;
}

export function parseBackhaulParam(value: string | undefined | null): boolean | undefined {
  if (value === '1' || value === 'true' || value === 'yes') return true;
  if (value === '0' || value === 'false' || value === 'no') return false;
  return undefined;
}
