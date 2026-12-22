import productsData from '@/data/products.json';
import type {
  CategoryId,
  CategoryMeta,
  FaqItem,
  MilestoneChip,
  Product,
  ShippingOption,
  StoreInfo,
} from '@/types/store';

export const PRODUCTS: Product[] = productsData as Product[];

export const STORE_INFO: StoreInfo = {
  name: 'Choices Books & Gifts',
  legalName: 'Choices Recovery Centers, LLC',
  tagline: 'You Always Have Choices',
  address: '220 East 78th Street',
  addressLine2: 'New York, NY 10075',
  neighborhood: 'Upper East Side · Between 2nd & 3rd Ave',
  phone: '(212) 794-3858',
  phoneHref: 'tel:+12127943858',
  email: 'info@choicesgifts.com',
  hours: [
    { label: 'Mon – Fri', value: '11:00 AM – 7:00 PM' },
    { label: 'Sat – Sun', value: '11:00 AM – 6:00 PM' },
  ],
  holidayHours: 'Dec 24: 11–6 · Dec 25: Closed · Dec 31: 11–6 · Jan 1: Closed',
  website: 'https://www.choicesgifts.com',
  freeShippingThreshold: 75,
  yearsServing: '35+',
  socials: [
    { name: 'Instagram', href: 'https://www.instagram.com/choicesgifts' },
    { name: 'Facebook', href: 'https://www.facebook.com/ChoicesNY' },
    { name: 'TikTok', href: 'https://www.tiktok.com/@choicesbooksandgifts' },
    { name: 'Twitter', href: 'https://twitter.com/choicesgifts' },
  ],
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'aa-medallions',
    label: 'AA Medallions',
    shortLabel: 'AA Coins',
    tagline: 'Bronze, tricolor, bling & daily chips',
    totalOnSite: 258,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/AA-Medallion-Purple-Silver-Gold-Plated-Years-1-65-A46.png?width=720',
    subcategories: [
      { handle: 'all-aa-medallions', label: 'All AA Coins', count: 258 },
      { handle: 'tricolor', label: 'Tricolor', count: 79 },
      { handle: 'blings-aa-and-na', label: 'Bling & Crystal', count: 180 },
      { handle: 'aa-bronze-aluminum', label: 'Bronze & Aluminum', count: 54 },
      { handle: 'aa-24-hour-monthly-chips', label: '24 Hr & Monthly', count: 79 },
      { handle: 'bill-bob-medallions', label: 'Bill & Bob', count: 18 },
    ],
  },
  {
    id: 'na-medallions',
    label: 'NA Medallions',
    shortLabel: 'NA Coins',
    tagline: 'Classic, glitter & glow-in-dark NA coins',
    totalOnSite: 142,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/NA-Black-Gold-and-Red-Medallion-Years-1-45-N36.png?width=720',
    subcategories: [
      { handle: 'na-medallions-na-coins', label: 'All NA Coins', count: 142 },
      { handle: 'na-tricolor-coins', label: 'Tricolor', count: 62 },
      { handle: 'na-bling', label: 'Bling', count: 55 },
      { handle: 'na-glow-in-dark', label: 'Glow in Dark', count: 13 },
      { handle: 'na-glitter-coins', label: 'Glitter', count: 14 },
      { handle: 'na-bronze', label: 'Bronze', count: 11 },
    ],
  },
  {
    id: 'sponsor-12step',
    label: 'Sponsor & 12-Step',
    shortLabel: 'Sponsor',
    tagline: 'Sponsor tokens, custom & inspirational coins',
    totalOnSite: 116,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/Grateful-Im-Not-Dead-AANA-Recovery-Coin-Gold-or-Silver-Z01.png?width=720',
    subcategories: [
      { handle: 'sponsor-coins', label: 'Sponsor & Sponsee', count: 15 },
      { handle: 'inspirational-medallions', label: 'Inspirational', count: 116 },
      { handle: 'other-12-step-medallions', label: 'Other 12-Step', count: 6 },
      { handle: 'conventions-programs-custom-made-products', label: 'Custom & Events', count: 67 },
    ],
  },
  {
    id: 'holders-keychains',
    label: 'Holders & Keychains',
    shortLabel: 'Holders',
    tagline: 'Coin keychains, displays & gift boxes',
    totalOnSite: 74,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/G001_-Key-Chain-Metal-Medallion-Holder-Silver-ROUND.png?width=720',
    subcategories: [
      { handle: 'medallion-display-holders', label: 'Display Holders', count: 14 },
      { handle: 'key-chains', label: 'Keychains', count: 34 },
    ],
  },
  {
    id: 'books',
    label: 'Books & Literature',
    shortLabel: 'Books',
    tagline: 'AA, NA, Al-Anon, daily readers & covers',
    totalOnSite: 257,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/G015_-AA-DOUBLE-Book-Cover-Hardcovers_-Serenity-Prayer-w-Coin_-10-Colors.jpg?width=720',
    subcategories: [
      { handle: 'alcoholics-anonymous', label: 'AA Books', count: 89 },
      { handle: 'narcotics-anonymous', label: 'NA Books', count: 11 },
      { handle: 'alanon', label: 'Al-Anon & CoDA', count: 51 },
      { handle: 'daily-meditation-readers', label: 'Daily Readers', count: 59 },
      { handle: 'personal-growth', label: 'Personal Growth', count: 56 },
      { handle: 'aa-na-book-covers', label: 'Book Covers', count: 10 },
      { handle: 'overeaters-anonymous', label: 'OA Books', count: 14 },
      { handle: 'substance-abuse', label: 'Substance Abuse', count: 58 },
      { handle: 'sex-love-addicts-anonymous', label: 'SAA Books', count: 19 },
      { handle: 'ca-ma', label: 'CA / DA / GA / MA', count: 14 },
    ],
  },
  {
    id: 'cards',
    label: 'Greeting Cards',
    shortLabel: 'Cards',
    tagline: 'Anniversary, sponsor & wallet cards',
    totalOnSite: 118,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/01_-Yearly-Steps-Countdown-Card-Days-Months-Years-1-65.png?width=720',
    subcategories: [
      { handle: 'cards-best-sellers', label: 'Best Sellers', count: 118 },
      { handle: 'wallet-cards', label: 'Wallet Cards', count: 60 },
      { handle: 'sponsorship-cards', label: 'Sponsorship', count: 20 },
      { handle: 'birthday-cards', label: 'Birthday', count: 5 },
      { handle: 'funny-cards', label: 'Funny Cards', count: 19 },
      { handle: 'lgbt-cards', label: 'LGBTQ+ Cards', count: 8 },
    ],
  },
  {
    id: 'jewelry',
    label: 'Jewelry',
    shortLabel: 'Jewelry',
    tagline: 'Sobriety necklaces, pendants & bracelets',
    totalOnSite: 75,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/G131_-Rainbow-Swirl-AA-Silver-Plated-Necklace.png?width=720',
    subcategories: [
      { handle: 'sobriety-recovery-necklaces', label: 'Necklaces', count: 38 },
      { handle: 'bracelets', label: 'Bracelets', count: 25 },
    ],
  },
  {
    id: 'gifts',
    label: 'Recovery Gifts',
    shortLabel: 'Gifts',
    tagline: 'Sponsor gifts, Serenity Prayer & keepsakes',
    totalOnSite: 320,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/G102_-Red-Heart-Pocket-Hug-A-Warm-Hug-For-You.jpg?width=720',
    subcategories: [
      { handle: 'sponsor-gifts', label: 'Sponsor Gifts', count: 31 },
      { handle: 'serenity-prayer-gifts', label: 'Serenity Prayer', count: 15 },
      { handle: 'sobriety-anniversary-gifts', label: 'Anniversary', count: 34 },
      { handle: 'sobriety-gifts-for-her', label: 'For Her', count: 61 },
      { handle: 'sobriety-gifts-for-him', label: 'For Him', count: 46 },
      { handle: 'novelty-gifts', label: 'Novelty & Misc', count: 49 },
    ],
  },
  {
    id: 'crystals-spiritual',
    label: 'Crystals & Wellness',
    shortLabel: 'Crystals',
    tagline: 'Candles, tarot, statues & gemstones',
    totalOnSite: 72,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/Tarot-Gift-Set-Set-of-3-Tarot-Cards.jpg?width=720',
    subcategories: [
      { handle: 'crystals-and-bracelets', label: 'Crystals & Gems', count: 72 },
      { handle: 'tarot-crystals-spiritual', label: 'Tarot & Oracle', count: 51 },
      { handle: 'candles', label: 'Candles & Aromas', count: 11 },
      { handle: 'buddhas-deities', label: 'Buddhas & Statues', count: 16 },
      { handle: 'spheres', label: 'Spheres', count: 5 },
    ],
  },
  {
    id: 'holiday-sale',
    label: 'Holiday & Sale',
    shortLabel: 'Sale',
    tagline: 'Seasonal coins & up to 75% off specials',
    totalOnSite: 571,
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/NA-Bronze-Medallion-Years-1-25-N56a.png?width=720',
    subcategories: [
      { handle: 'sale', label: 'All Sale Items', count: 571 },
      { handle: 'holiday-medallions-halloween-christmas', label: 'Holiday Coins', count: 72 },
    ],
  },
];

export const MILESTONE_CHIPS: MilestoneChip[] = [
  { id: '24hr', label: '24 Hours', short: '24 Hr', query: '24' },
  { id: '30d', label: '30 Days', short: '30 Day', query: 'Days' },
  { id: '6mo', label: '6 Months', short: '6 Mo', query: 'Month' },
  { id: '1yr', label: '1 Year', short: '1 Yr', query: '1' },
  { id: '5yr', label: '5 Years', short: '5 Yr', query: 'Bronze' },
  { id: '10yr', label: '10+ Years', short: '10+ Yr', query: 'Tricolor' },
  { id: 'silver', label: 'Pure Silver', short: 'Silver', query: 'Silver' },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'usps-standard',
    label: 'USPS Standard',
    eta: '3–7 business days · Tracking included',
    price: 5.95,
    freeOver: 75,
  },
  {
    id: 'usps-priority',
    label: 'USPS Priority Mail',
    eta: '2–5 business days',
    price: 9.95,
  },
  {
    id: 'fedex-express',
    label: 'FedEx Express',
    eta: 'Order by 1 PM for same-day dispatch',
    price: 18.5,
  },
  {
    id: 'nyc-pickup',
    label: 'In-Store NYC Pickup',
    eta: 'Ready same day at 220 E 78th St',
    price: 0,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-we-sell',
    category: 'Store',
    question: 'What does Choices Books & Gifts sell?',
    answer:
      'We specialize in AA, NA, and custom bling sobriety medallions, recovery literature, greeting cards, coin holders, crystals, candles, jewelry, and thoughtful wellness gifts — serving the community for over 35 years.',
  },
  {
    id: 'what-is-chip',
    category: 'Medallions',
    question: 'What is a sobriety chip or recovery medallion?',
    answer:
      'A token celebrating recovery milestones — from 24 hours, 30 days, and 6 months to 1 year and decades beyond. We carry bronze, aluminum, tricolor, pure silver, and handcrafted crystal bling designs.',
  },
  {
    id: 'shipping-speed',
    category: 'Shipping',
    question: 'How fast do orders ship?',
    answer:
      'Standard orders placed before 2 PM ship the same day ~99% of the time. FedEx orders placed by 1 PM ship same day (no Sunday FedEx pickups). Custom bling medallions take extra crafting time.',
  },
  {
    id: 'returns-policy',
    category: 'Returns',
    question: 'What is your return policy?',
    answer:
      '21-day return window from delivery for unused medallions, jewelry, and gifts in original packaging (no restocking fee). Books, greeting cards, and custom/personalized items are final sale.',
  },
  {
    id: 'bulk-orders',
    category: 'Groups',
    question: 'Can we order in bulk for meetings or conventions?',
    answer:
      'Yes! Group treasurers, meeting secretaries, sponsors, and gift shops regularly order medallions, chips, books, and cards in quantity. Use our Bulk Orders page to request availability and lead times.',
  },
];

export function getCategoryById(id: string | undefined): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getProductByHandle(handle: string | undefined): Product | undefined {
  return PRODUCTS.find((p) => p.handle === handle);
}

export function getProductsByCategory(categoryId: CategoryId | 'all'): Product[] {
  if (categoryId === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === categoryId || p.categories.includes(categoryId));
}

export function getRelatedProducts(product: Product, limit = 6): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.categories.includes(product.category)),
  ).slice(0, limit);
}

export function getBestsellers(limit = 8): Product[] {
  const picks: Product[] = [];
  const preferredCats: CategoryId[] = [
    'aa-medallions',
    'na-medallions',
    'holders-keychains',
    'books',
    'cards',
    'jewelry',
    'gifts',
    'crystals-spiritual',
  ];
  for (const cat of preferredCats) {
    const found = PRODUCTS.find((p) => p.category === cat && p.isBestseller) ?? PRODUCTS.find((p) => p.category === cat);
    if (found && !picks.some((x) => x.id === found.id)) picks.push(found);
  }
  for (const p of PRODUCTS) {
    if (picks.length >= limit) break;
    if (!picks.some((x) => x.id === p.id)) picks.push(p);
  }
  return picks.slice(0, limit);
}

export function getTotalSiteItemCount(): number {
  return CATEGORIES.reduce((sum, c) => sum + c.totalOnSite, 0);
}
