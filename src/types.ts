export type FleetCategoryId = 'small-pickup' | 'mazda' | 'bedford' | 'sample';

export interface VehicleInfo {
  id: string;
  category: FleetCategoryId;
  categoryLabelEn: string;
  categoryLabelUr: string;
  nameUrdu: string;
  nameEnglish: string;
  subtitleUrdu: string;
  subtitleEnglish: string;
  sizeBadgeEn: string;
  sizeBadgeUr: string;
  bodySizeEn: string;
  bodySizeUr: string;
  widthEn: string;
  widthUr: string;
  capacity: string;
  capacityUrdu: string;
  dimensions: string;
  dimensionsUrdu: string;
  availability: 'main' | 'on-requirement';
  availabilityNoteEn?: string;
  availabilityNoteUr?: string;
  bestForLineEn: string;
  bestForLineUr: string;
  idealForUrdu: string[];
  idealForEnglish: string[];
  image: string;
  fallbackImage?: string;
  badgeUrdu: string;
  badgeEnglish: string;
  tagColor: string;
  altUrdu: string;
  altEnglish: string;
  /** Keep legacy grouping flag for compact overview references */
  isPrimaryPreview?: boolean;
}

export interface ServiceAreaCity {
  id: string;
  nameUrdu: string;
  nameEnglish: string;
  descriptionUrdu: string;
  descriptionEnglish: string;
  phone: string;
  phoneRaw: string;
  whatsappUrl: string;
}

export interface BookingFormData {
  /** City IDs (MASTER_CITIES id or 'other'), never localised labels. */
  originCityId: string;
  destinationCityId: string;
  otherOriginCity: string;
  otherDestinationCity: string;
  pickupAddress: string;
  dropAddress: string;
  vehicleType: string;
  /** GOODS_TYPES id, never a localised label. */
  goodsTypeId: string;
  weight: string;
  goodsDimensions: string;
  shiftingFloorAccess: string;
  labourNeeded: boolean;
  isBackhaul: boolean;
  loadingDate: string;
  /** Optional: '' | 'morning' | 'afternoon' | 'evening' */
  preferredTime: string;
  customerName: string;
  customerPhone: string;
  specialInstructions: string;
  isCorporateInquiry?: boolean;
  companyName?: string;
  monthlyTrips?: string;
  industryType?: string;
}
