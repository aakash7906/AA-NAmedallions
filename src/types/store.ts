export type CategoryId =
  | 'aa-medallions'
  | 'na-medallions'
  | 'sponsor-12step'
  | 'holders-keychains'
  | 'books'
  | 'cards'
  | 'jewelry'
  | 'gifts'
  | 'crystals-spiritual'
  | 'holiday-sale';

export interface Subcategory {
  handle: string;
  label: string;
  count: number;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
  totalOnSite: number;
  image: string;
  subcategories: Subcategory[];
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  productType: string;
  price: number;
  compareAtPrice: number | null;
  available: boolean;
  category: CategoryId;
  categories: CategoryId[];
  subcategories: string[];
  image: string;
  images: string[];
  variantLabel: string;
  variants: string[];
  summary: string;
  description: string;
  rating: number;
  reviewCount: number;
  supportsEngraving: boolean;
  isBestseller: boolean;
  isFeatured: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  handle: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  variant?: string;
  milestoneNote?: string;
}

export interface ShippingOption {
  id: 'usps-standard' | 'usps-priority' | 'fedex-express' | 'nyc-pickup';
  label: string;
  eta: string;
  price: number;
  freeOver?: number;
}

export interface MilestoneChip {
  id: string;
  label: string;
  short: string;
  query: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface StoreInfo {
  name: string;
  legalName: string;
  tagline: string;
  address: string;
  addressLine2: string;
  neighborhood: string;
  phone: string;
  phoneHref: string;
  email: string;
  hours: { label: string; value: string }[];
  holidayHours: string;
  website: string;
  freeShippingThreshold: number;
  yearsServing: string;
  socials: { name: string; href: string }[];
}
