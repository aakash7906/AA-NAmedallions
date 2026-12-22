import { FAQ_ITEMS, PRODUCTS, STORE_INFO } from '@/data/catalog';
import type { CategoryId, Product } from '@/types/store';

export interface SemanticSearchResult {
  products: Product[];
  intentTags: string[];
  maxPrice?: number;
}

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'for',
  'my',
  'to',
  'with',
  'and',
  'or',
  'in',
  'on',
  'of',
  'is',
  'are',
  'i',
  'need',
  'want',
  'looking',
  'find',
  'me',
  'some',
  'gift',
  'gifts',
  'under',
  'below',
  'less',
  'than',
  'bucks',
  'dollars',
]);

const CATEGORY_HINTS: Array<{ keywords: string[]; category: CategoryId; label: string }> = [
  { keywords: ['aa', 'alcoholics', 'bill', 'bob'], category: 'aa-medallions', label: 'AA Medallions' },
  { keywords: ['na', 'narcotics', 'glow'], category: 'na-medallions', label: 'NA Medallions' },
  { keywords: ['sponsor', 'sponsee', '12-step', '12 step', 'step'], category: 'sponsor-12step', label: 'Sponsor & 12-Step' },
  { keywords: ['holder', 'keychain', 'key', 'case', 'pouch'], category: 'holders-keychains', label: 'Holders & Keychains' },
  { keywords: ['book', 'books', 'big book', 'literature', 'read', 'journal'], category: 'books', label: 'Books' },
  { keywords: ['card', 'cards', 'funny', 'greeting', 'birthday', 'anniversary'], category: 'cards', label: 'Cards' },
  { keywords: ['jewelry', 'necklace', 'bracelet', 'ring', 'pendant', 'earring'], category: 'jewelry', label: 'Jewelry' },
  { keywords: ['crystal', 'crystals', 'spiritual', 'candle', 'incense', 'sage', 'stone'], category: 'crystals-spiritual', label: 'Crystals & Spiritual' },
  { keywords: ['sale', 'discount', 'clearance', 'deal'], category: 'holiday-sale', label: 'On Sale' },
];

export function semanticSearchProducts(rawQuery: string, limit = 12): SemanticSearchResult {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return { products: PRODUCTS.slice(0, limit), intentTags: [] };
  }

  const intentTags: string[] = [];
  let maxPrice: number | undefined;

  const priceMatch = q.match(/(?:under|below|less than|max|<)\s*\$?\s*(\d+(?:\.\d+)?)/i);
  if (priceMatch) {
    maxPrice = Number.parseFloat(priceMatch[1]);
    if (!Number.isNaN(maxPrice)) {
      intentTags.push(`Under $${maxPrice}`);
    }
  }

  const matchedCategories = new Set<CategoryId>();
  for (const hint of CATEGORY_HINTS) {
    if (hint.keywords.some((kw) => q.includes(kw))) {
      matchedCategories.add(hint.category);
      intentTags.push(hint.label);
    }
  }

  const tokens = q
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t) && !/^\d+$/.test(t));

  // Detect milestone numbers like "1 year", "30 days", "24 hour", "5 yr"
  const milestoneMatch = q.match(/(\d+)\s*(?:yr|year|years|mo|month|months|day|days|hr|hour|hours)/i);
  if (milestoneMatch) {
    intentTags.push(milestoneMatch[0]);
  }

  const scored = PRODUCTS.map((p) => {
    if (maxPrice !== undefined && p.price > maxPrice) {
      return { product: p, score: -1 };
    }

    let score = 0;
    const title = p.title.toLowerCase();
    const summary = p.summary.toLowerCase();
    const desc = p.description.toLowerCase();
    const subs = p.subcategories.join(' ').toLowerCase();
    const pType = p.productType.toLowerCase();

    if (matchedCategories.size > 0) {
      if (matchedCategories.has(p.category) || p.categories.some((c) => matchedCategories.has(c))) {
        score += 12;
      }
    }

    if (title.includes(q)) score += 20;

    for (const token of tokens) {
      if (title.includes(token)) score += 6;
      if (subs.includes(token) || pType.includes(token)) score += 5;
      if (summary.includes(token)) score += 3;
      if (desc.includes(token)) score += 1.5;
    }

    if (milestoneMatch) {
      const num = milestoneMatch[1];
      if (title.includes(num) || p.variants.some((v) => v.toLowerCase().includes(num))) {
        score += 5;
      }
    }

    if (q.includes('sale') && p.compareAtPrice && p.compareAtPrice > p.price) {
      score += 8;
    }

    if (p.isBestseller && score > 0) score += 1.5;
    if (p.available && score > 0) score += 1;

    return { product: p, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    products: scored.slice(0, limit).map((s) => s.product),
    intentTags: Array.from(new Set(intentTags)).slice(0, 4),
    maxPrice,
  };
}

export type MessageTone = 'Heartfelt' | 'Traditional' | 'Lighthearted';

export function generateEngravingSuggestions(
  product: Product,
  tone: MessageTone,
  milestoneLabel = '1 Year',
): string[] {
  const isCard = product.category === 'cards';

  if (isCard) {
    if (tone === 'Lighthearted') {
      return [
        `Happy ${milestoneLabel}! Still weird, still sober. Proud of you!`,
        `${milestoneLabel} down! Thanks for not making me look like a bad sponsor.`,
        `Congrats on ${milestoneLabel}! Keep coming back (we like you here).`,
        `One day at a time—and look at you at ${milestoneLabel}!`,
      ];
    }
    if (tone === 'Traditional') {
      return [
        `Congratulations on ${milestoneLabel} of recovery. One Day at a Time.`,
        `Wishing you continued serenity and strength on your ${milestoneLabel} milestone.`,
        `With gratitude for your journey—happy ${milestoneLabel} anniversary.`,
        `To Thine Own Self Be True. Celebrating ${milestoneLabel} with you.`,
      ];
    }
    return [
      `So proud of your courage and ${milestoneLabel} of hard-earned grace.`,
      `Every day you show up inspires everyone around you. Happy ${milestoneLabel}!`,
      `Grateful to walk beside you in recovery. Happy ${milestoneLabel}!`,
      `${milestoneLabel} of choosing yourself and your peace. Keep shining.`,
    ];
  }

  // Max 60 chars for medallion engraving / gift notes
  if (tone === 'Lighthearted') {
    return [
      `${milestoneLabel} · Still Sober & Still Standing!`,
      `${milestoneLabel} · Keep Coming Back!`,
      `Proud Sponsor · ${milestoneLabel} Strong`,
      `${milestoneLabel} · ODAAT & Loving It`,
    ];
  }
  if (tone === 'Traditional') {
    return [
      `${milestoneLabel} · One Day at a Time`,
      `To Thine Own Self Be True · ${milestoneLabel}`,
      `${milestoneLabel} · Serenity, Courage & Wisdom`,
      `Gratitude & Service · ${milestoneLabel}`,
    ];
  }
  return [
    `${milestoneLabel} · Proud of Every Single Day`,
    `For ${milestoneLabel} of Strength & Grace`,
    `Always In Your Corner · ${milestoneLabel}`,
    `${milestoneLabel} · You Always Have Choices`,
  ];
}

export interface SmartBundle {
  items: Product[];
  reason: string;
  totalPrice: number;
}

export function getSmartGiftBundle(product: Product): SmartBundle {
  const picks: Product[] = [];

  const isMedallion =
    product.category === 'aa-medallions' ||
    product.category === 'na-medallions' ||
    product.category === 'sponsor-12step';

  if (isMedallion) {
    const holder = PRODUCTS.find(
      (p) => p.id !== product.id && p.category === 'holders-keychains' && p.available,
    );
    const card = PRODUCTS.find(
      (p) => p.id !== product.id && p.category === 'cards' && p.available,
    );
    if (holder) picks.push(holder);
    if (card) picks.push(card);

    return {
      items: picks,
      reason:
        'Pair this medallion with a protective keychain holder so it can be carried daily, plus a milestone card for a personal note.',
      totalPrice: picks.reduce((sum, item) => sum + item.price, product.price),
    };
  }

  // For books, cards, jewelry, crystals, etc.
  const coin = PRODUCTS.find(
    (p) => p.id !== product.id && p.category === 'aa-medallions' && p.isBestseller && p.available,
  );
  const giftOrCard = PRODUCTS.find(
    (p) =>
      p.id !== product.id &&
      (product.category === 'cards' ? p.category === 'gifts' : p.category === 'cards') &&
      p.available,
  );
  if (coin) picks.push(coin);
  if (giftOrCard) picks.push(giftOrCard);

  return {
    items: picks,
    reason:
      'Complete the milestone moment by pairing this pick with a classic sobriety token and a thoughtful keepsake.',
    totalPrice: picks.reduce((sum, item) => sum + item.price, product.price),
  };
}

export interface ParsedBulkOrder {
  selectedTypes: string[];
  qtyTier: string;
  notes: string;
  summary: string;
}

export function parseBulkOrderPrompt(prompt: string): ParsedBulkOrder {
  const q = prompt.toLowerCase();
  const types: string[] = [];

  if (q.includes('aa') || q.includes('alcoholics') || q.includes('24') || q.includes('bronze') || q.includes('chip')) {
    types.push('AA Medallions & Chips');
  }
  if (q.includes('na') || q.includes('narcotics')) {
    types.push('NA Medallions & Chips');
  }
  if (q.includes('bling') || q.includes('crystal') || q.includes('custom')) {
    types.push('Custom Bling Coins');
  }
  if (q.includes('book') || q.includes('big book') || q.includes('literature') || q.includes('12x12')) {
    types.push('Books & Literature');
  }
  if (q.includes('card') || q.includes('greeting') || q.includes('wallet')) {
    types.push('Greeting & Wallet Cards');
  }
  if (q.includes('sponsor') || q.includes('holder') || q.includes('keychain')) {
    types.push('Sponsor Gifts & Holders');
  }

  if (types.length === 0) {
    types.push('AA Medallions & Chips');
  }

  let qtyTier = '50–99 units';
  const numMatch = q.match(/\b(\d{2,4})\b/);
  if (numMatch) {
    const n = Number.parseInt(numMatch[1], 10);
    if (n < 50) qtyTier = '25–49 units';
    else if (n < 100) qtyTier = '50–99 units';
    else if (n < 250) qtyTier = '100–249 units';
    else qtyTier = '250+ units';
  }

  const notes = `AI-parsed request: "${prompt.trim()}"\nRecommended categories: ${types.join(', ')}.\nEstimated tier: ${qtyTier}.`;

  return {
    selectedTypes: types,
    qtyTier,
    notes,
    summary: `Selected ${types.length} item ${types.length === 1 ? 'category' : 'categories'} (${qtyTier}) and drafted your order notes.`,
  };
}

export interface MilestoneStatus {
  daysSober: number;
  yearsSober: number;
  nextMilestoneLabel: string;
  daysUntilNext: number;
  recommendedQuery: string;
}

const MILESTONE_DAYS: Array<{ days: number; label: string; query: string }> = [
  { days: 30, label: '30 Days', query: '30 Days' },
  { days: 60, label: '60 Days', query: 'Days' },
  { days: 90, label: '90 Days', query: 'Days' },
  { days: 180, label: '6 Months', query: 'Month' },
  { days: 270, label: '9 Months', query: 'Month' },
  { days: 365, label: '1 Year', query: '1 Year' },
  { days: 730, label: '2 Years', query: 'Bronze' },
  { days: 1095, label: '3 Years', query: 'Bronze' },
  { days: 1825, label: '5 Years', query: 'Bronze' },
  { days: 3650, label: '10 Years', query: 'Tricolor' },
];

export function computeMilestoneStatus(dateStr: string): MilestoneStatus | null {
  const start = new Date(dateStr);
  if (Number.isNaN(start.getTime())) return null;

  const now = new Date();
  const diffMs = now.getTime() - start.getTime();
  const daysSober = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const yearsSober = Math.floor(daysSober / 365);

  const next =
    MILESTONE_DAYS.find((m) => m.days > daysSober) ?? {
      days: (yearsSober + 1) * 365,
      label: `${yearsSober + 1} Years`,
      query: 'Tricolor',
    };

  return {
    daysSober,
    yearsSober,
    nextMilestoneLabel: next.label,
    daysUntilNext: Math.max(1, next.days - daysSober),
    recommendedQuery: next.query,
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  products?: Product[];
  quickReplies?: string[];
}

export function generateAssistantReply(userInput: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = userInput.trim().toLowerCase();

  // Store hours / location / shipping / returns / bulk FAQs
  if (
    q.includes('hour') ||
    q.includes('open') ||
    q.includes('address') ||
    q.includes('location') ||
    q.includes('where') ||
    q.includes('nyc') ||
    q.includes('pickup')
  ) {
    return {
      text: `We're located at ${STORE_INFO.address}, ${STORE_INFO.addressLine2} (${STORE_INFO.neighborhood}).\n\nHours: Mon–Fri 11 AM–7 PM · Sat–Sun 11 AM–6 PM. Same-day NYC pickup is free!`,
      quickReplies: ['Shipping & returns', 'Find a 1-Year gift', 'Bulk order pricing'],
    };
  }

  if (q.includes('ship') || q.includes('deliver') || q.includes('return') || q.includes('refund')) {
    const shipFaq = FAQ_ITEMS.find((f) => f.id === 'shipping-speed')?.answer ?? '';
    const retFaq = FAQ_ITEMS.find((f) => f.id === 'returns-policy')?.answer ?? '';
    return {
      text: `${shipFaq}\n\nFree standard shipping on orders over $${STORE_INFO.freeShippingThreshold}. Returns: ${retFaq}`,
      quickReplies: ['Store hours & NYC pickup', 'Best-selling medallions', 'Funny recovery cards'],
    };
  }

  if (q.includes('bulk') || q.includes('meeting') || q.includes('group') || q.includes('wholesale')) {
    return {
      text: `We love supporting homegroups, clubs, and treatment centers! You can request group pricing for 25 to 250+ medallions, chips, books, or cards on our Bulk Orders page—including our new AI Quote Assistant.`,
      quickReplies: ['Show AA medallions', 'Show NA medallions', 'Books & literature'],
    };
  }

  if (q.includes('engrav') || q.includes('custom') || q.includes('message') || q.includes('note')) {
    return {
      text: `Many of our medallions support custom milestone notes/engraving! Open any medallion product page and use the built-in AI Engraving & Gift Note Generator to test Heartfelt, Traditional, or Lighthearted messages.`,
      products: PRODUCTS.filter((p) => p.supportsEngraving && p.available).slice(0, 3),
      quickReplies: ['1 Year AA coin', 'Funny sponsee card', 'Coin holders'],
    };
  }

  // Product / Gift / Milestone search
  const { products, intentTags } = semanticSearchProducts(userInput, 4);
  if (products.length > 0) {
    const tagNote = intentTags.length > 0 ? ` (${intentTags.join(' · ')})` : '';
    return {
      text: `Here are top picks from Choices Books & Gifts matching your request${tagNote}:`,
      products,
      quickReplies: ['Under $20 gifts', 'Pair with a card', 'Shipping & NYC pickup'],
    };
  }

  return {
    text: `I'm the Choices AI Gift & Milestone Concierge. Tell me who you're shopping for (yourself, sponsee, sponsor, or a meeting group), the milestone, or your budget, and I'll find the right medallions, books, or cards.`,
    quickReplies: [
      '1 Year AA medallion',
      'Funny gift for sponsee under $20',
      'Glow in the dark NA coin',
      'Store hours & shipping',
    ],
  };
}
