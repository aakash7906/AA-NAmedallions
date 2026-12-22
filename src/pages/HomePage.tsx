import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  ChevronRight,
  MapPin,
  Package,
  RotateCcw,
  Sparkles,
  Truck,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useStore } from '@/context/StoreContext';
import {
  CATEGORIES,
  MILESTONE_CHIPS,
  PRODUCTS,
  STORE_INFO,
  getBestsellers,
  getProductsByCategory,
  getTotalSiteItemCount,
} from '@/data/catalog';

const TRUST_ITEMS = [
  { icon: Truck, label: 'Same-Day Ship', sub: 'Before 2 PM' },
  { icon: RotateCcw, label: '21-Day Returns', sub: 'No restock fee' },
  { icon: Award, label: `${STORE_INFO.yearsServing} Years`, sub: 'NYC shop' },
  { icon: Package, label: 'Bulk Pricing', sub: 'Groups & clubs' },
];

export function HomePage() {
  const { setChatOpen } = useStore();
  const bestsellers = getBestsellers(6);
  const aaCoins = getProductsByCategory('aa-medallions').slice(0, 6);
  const books = getProductsByCategory('books').slice(0, 6);
  const cardsAndGifts = [
    ...getProductsByCategory('cards').slice(0, 3),
    ...getProductsByCategory('gifts').slice(0, 3),
  ];
  const crystals = getProductsByCategory('crystals-spiritual').slice(0, 6);
  const totalCount = getTotalSiteItemCount();

  return (
    <div className="space-y-8 pb-12 sm:space-y-11 sm:pb-16">
      {/* 1. Compact Visual Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 sm:pt-5">
        <div className="relative overflow-hidden rounded-3xl bg-inverted shadow-lg">
          <img
            src="/brand/hero-medallions.jpg"
            alt="Choices AA and NA crystal sobriety medallions"
            className="h-[340px] w-full object-cover object-center sm:h-[400px] lg:h-[430px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-overlay-strong via-overlay to-transparent sm:bg-gradient-to-r sm:from-overlay-strong sm:via-overlay sm:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 text-hero-foreground sm:inset-y-0 sm:max-w-lg sm:justify-center sm:p-10">
            <Badge variant="secondary" className="mb-3 w-fit">
              {totalCount.toLocaleString()}+ Recovery Items
            </Badge>
            <h1 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              Celebrate every milestone.
            </h1>
            <p className="mt-2.5 text-sm text-hero-foreground/85 sm:text-base">
              AA &amp; NA medallions, books, crystals, and gifts.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                size="sm"
                onClick={() => setChatOpen(true)}
                className="rounded-full"
              >
                <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                Ask AI Gift Concierge
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scrollable Category Story Strip */}
      <section className="mx-auto max-w-7xl">
        <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
          <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
            Shop by Category
          </h2>
          <Link
            to="/categories"
            className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary hover:underline"
          >
            All {CATEGORIES.length} <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1 sm:gap-4 sm:px-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop/${cat.id}`}
              className="group flex w-[76px] shrink-0 flex-col items-center gap-1.5 text-center sm:w-[88px]"
            >
              <div className="relative h-[70px] w-[70px] overflow-hidden rounded-full border-2 border-border bg-media-bg p-1.5 transition-all group-hover:border-primary group-hover:shadow-md sm:h-[82px] sm:w-[82px]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="h-full w-full rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="line-clamp-1 text-[11px] font-semibold text-foreground sm:text-xs">
                {cat.shortLabel}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Milestone Quick Picker */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">          
              <h2 className="text-sm font-bold text-foreground sm:text-base">Quick Milestone</h2>
            </div>
            <Link to="/shop/aa-medallions" className="text-xs font-semibold text-primary hover:underline">
              Explore coins
            </Link>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
            {MILESTONE_CHIPS.map((m) => (
              <Link
                key={m.id}
                to={`/shop?q=${encodeURIComponent(m.query)}`}
                className="shrink-0 rounded-full border border-border bg-surface-subtle px-4 py-2 text-xs font-semibold text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {m.short}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Sellers Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* 5. All Categories Visual Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              Explore Every Department
            </h2>
            <p className="text-xs text-muted-foreground">All {CATEGORIES.length} collections from choicesgifts.com</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop/${cat.id}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-media-bg p-3">
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-3">
                <div className="min-w-0">
                  <h3 className="truncate text-xs font-bold text-foreground sm:text-sm">
                    {cat.label}
                  </h3>
                  <p className="text-[11px] text-muted-foreground">{cat.totalOnSite} items</p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Pure Silver Feature Card */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm lg:grid lg:grid-cols-2">
          <div className="relative aspect-[16/11] w-full overflow-hidden bg-inverted lg:aspect-auto">
            <img
              src="/brand/sterling-feature.png"
              alt="Pure silver AA recovery medallion"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center bg-cream p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold leading-tight text-foreground sm:text-4xl">
              Milestone coins built to last a lifetime.
            </h2>
            <div className="mt-5 flex flex-nowrap items-center gap-2">
              <Link to="/shop/aa-medallions">
                <Button size="sm">
                  Shop AA Coins
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link to="/shop/na-medallions">
                <Button size="sm" variant="outline">Shop NA Coins</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. AA Medallions Carousel */}
      <section className="mx-auto max-w-7xl">
        <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
          <h2 className="text-lg font-bold tracking-tight text-foreground">AA Chips &amp; Coins</h2>
          <Link to="/shop/aa-medallions" className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary">
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-6 lg:grid-cols-6">
          {aaCoins.map((p) => (
            <ProductCard key={p.id} product={p} compact className="w-[162px] shrink-0 sm:w-auto" />
          ))}
        </div>
      </section>

      {/* 8. Books & Daily Readers Carousel */}
      <section className="mx-auto max-w-7xl">
        <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
          <h2 className="text-lg font-bold tracking-tight text-foreground">Books &amp; Daily Readers</h2>
          <Link to="/shop/books" className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary">
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-6 lg:grid-cols-6">
          {books.map((p) => (
            <ProductCard key={p.id} product={p} compact className="w-[162px] shrink-0 sm:w-auto" />
          ))}
        </div>
      </section>

      {/* 9. Cards & Sponsor Gifts Carousel */}
      <section className="mx-auto max-w-7xl">
        <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
          <h2 className="text-lg font-bold tracking-tight text-foreground">Cards &amp; Sponsor Gifts</h2>
          <Link to="/shop/cards" className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary">
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-6 lg:grid-cols-6">
          {cardsAndGifts.map((p) => (
            <ProductCard key={p.id} product={p} compact className="w-[162px] shrink-0 sm:w-auto" />
          ))}
        </div>
      </section>

      {/* 10. Crystals & Wellness Carousel */}
      <section className="mx-auto max-w-7xl">
        <div className="mb-3 flex items-center justify-between px-4 sm:px-6">
          <h2 className="text-lg font-bold tracking-tight text-foreground">Crystals, Tarot &amp; Candles</h2>
          <Link to="/shop/crystals-spiritual" className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary">
            View all <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-6 lg:grid-cols-6">
          {crystals.map((p) => (
            <ProductCard key={p.id} product={p} compact className="w-[162px] shrink-0 sm:w-auto" />
          ))}
        </div>
      </section>

      {/* 11. Bulk Orders & NYC Store Split Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          <Link
            to="/bulk-orders"
            className="flex items-center justify-between gap-4 rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:p-6"
          >
            <div>
              <Badge variant="secondary" className="mb-2">Meetings &amp; Groups</Badge>
              <h3 className="text-lg font-bold">Bulk &amp; Custom Orders</h3>
              <p className="mt-1 text-xs text-primary-foreground/80">
                Medallions, books &amp; cards for anniversaries or conventions.
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>

          <Link
            to="/contact"
            className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-secondary p-5 text-secondary-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:p-6"
          >
            <div>
              <Badge variant="outline" className="mb-2">
                <MapPin className="mr-1 h-3 w-3" /> Upper East Side
              </Badge>
              <h3 className="text-lg font-bold">Visit Our NYC Shop</h3>
              <p className="mt-1 text-xs text-secondary-foreground/80">
                {STORE_INFO.address} · Open 7 days a week
              </p>
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary-foreground/10">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </section>

      {/* 12. Trust Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-foreground sm:text-sm">{label}</p>
                <p className="truncate text-[11px] text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          Showing {PRODUCTS.length} curated items across {CATEGORIES.length} live departments from choicesgifts.com
        </p>
      </section>
    </div>
  );
}
