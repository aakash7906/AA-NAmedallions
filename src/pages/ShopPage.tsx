import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet } from '@/components/ui/sheet';
import { CATEGORIES, PRODUCTS, getCategoryById } from '@/data/catalog';
import { semanticSearchProducts } from '@/lib/aiEngine';
import { cn } from '@/lib/utils';
import type { CategoryId } from '@/types/store';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'sale';

export function ShopPage() {
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeCategory: CategoryId | 'all' =
    category && CATEGORIES.some((c) => c.id === category) ? (category as CategoryId) : 'all';
  const activeMeta = activeCategory === 'all' ? undefined : getCategoryById(activeCategory);

  const urlQuery = searchParams.get('q') ?? '';
  const urlSub = searchParams.get('sub') ?? '';

  const [sort, setSort] = useState<SortOption>('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlySale, setOnlySale] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [filterOpen, setFilterOpen] = useState(false);

  const updateQuery = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const updateSub = (sub: string) => {
    const next = new URLSearchParams(searchParams);
    if (sub && sub !== urlSub) next.set('sub', sub);
    else next.delete('sub');
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setOnlyInStock(false);
    setOnlySale(false);
    setMaxPrice(200);
    setSort('featured');
    if (activeCategory !== 'all') {
      navigate('/shop', { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const selectCategory = (nextCat: CategoryId | 'all') => {
    const next = new URLSearchParams(searchParams);
    next.delete('sub');
    const qs = next.toString();
    const target = nextCat === 'all' ? '/shop' : `/shop/${nextCat}`;
    navigate(qs ? `${target}?${qs}` : target, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = urlQuery.trim().toLowerCase();
    let list =
      activeCategory === 'all'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory || p.categories.includes(activeCategory));

    if (urlSub) {
      const subMatches = list.filter((p) => p.subcategories.includes(urlSub));
      if (subMatches.length > 0) list = subMatches;
    }

    if (q) {
      const semanticHits = new Set(semanticSearchProducts(q, 80).products.map((p) => p.id));
      list = list.filter(
        (p) =>
          semanticHits.has(p.id) ||
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.vendor.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q) ||
          p.subcategories.some((s) => s.toLowerCase().includes(q)),
      );
    }

    if (onlyInStock) list = list.filter((p) => p.available);
    if (onlySale) list = list.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
    if (maxPrice < 200) list = list.filter((p) => p.price <= maxPrice);

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'sale':
        list.sort((a, b) => {
          const da = a.compareAtPrice ? a.compareAtPrice - a.price : 0;
          const db = b.compareAtPrice ? b.compareAtPrice - b.price : 0;
          return db - da;
        });
        break;
      default:
        list.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
    }

    return list;
  }, [activeCategory, urlSub, urlQuery, onlyInStock, onlySale, maxPrice, sort]);

  const activeFilterCount =
    Number(activeCategory !== 'all') +
    Number(onlyInStock) +
    Number(onlySale) +
    Number(maxPrice < 200) +
    Number(Boolean(urlSub));

  return (
    <div className="pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
        {/* Title & count */}
        <div className="mb-3">
          <div className="flex items-center justify-between gap-2.5 sm:justify-start">
            <h1 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {activeMeta ? activeMeta.label : 'All Products'}
            </h1>
            <Badge variant="accent" className="shrink-0 text-[10px]">
              {filtered.length} shown
            </Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {activeMeta
              ? `${activeMeta.tagline} · ${activeMeta.totalOnSite} on store`
              : 'Curated catalog across every department'}
          </p>
        </div>

        {/* Subcategory chips */}
        {activeMeta ? (
          <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-0.5">
            {activeMeta.subcategories.map((sub) => (
              <button
                key={sub.handle}
                type="button"
                onClick={() => updateSub(sub.handle)}
                className={cn(
                  'shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                  urlSub === sub.handle
                    ? 'border-primary bg-accent text-accent-foreground font-semibold'
                    : 'border-border bg-card text-muted-foreground hover:text-foreground',
                )}
              >
                {sub.label}
              </button>
            ))}
          </div>
        ) : null}

        {/* Search & filter toolbar */}
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="shop-search"
              name="shop-search"
              aria-label="Search catalog"
              value={urlQuery}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder={`Search ${activeMeta ? activeMeta.shortLabel.toLowerCase() : 'catalog'}…`}
              className="h-10 rounded-full pl-9 pr-9 text-xs sm:text-sm"
            />
            {urlQuery ? (
              <button
                type="button"
                onClick={() => updateQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:flex-none">
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="h-10 w-full cursor-pointer appearance-none rounded-full border border-input bg-card pl-3.5 pr-9 text-xs font-semibold text-foreground transition-colors hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="sale">Biggest Savings</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>

            <Button
              variant={activeFilterCount > 0 ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterOpen(true)}
              className="h-10 shrink-0 gap-1.5 px-4 text-xs"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 ? (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-foreground/20 px-1 text-[10px] font-bold">
                  {activeFilterCount}
                </span>
              ) : null}
            </Button>
          </div>
        </div>

        {/* Active filter pills */}
        {(activeCategory !== 'all' || urlQuery || onlyInStock || onlySale || maxPrice < 200 || urlSub) ? (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {activeMeta ? (
              <button
                type="button"
                onClick={() => selectCategory('all')}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground cursor-pointer"
              >
                {activeMeta.shortLabel} <X className="h-3 w-3" />
              </button>
            ) : null}
            {urlQuery ? (
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground cursor-pointer"
              >
                &ldquo;{urlQuery}&rdquo; <X className="h-3 w-3" />
              </button>
            ) : null}
            {onlyInStock ? (
              <button
                type="button"
                onClick={() => setOnlyInStock(false)}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground cursor-pointer"
              >
                In stock <X className="h-3 w-3" />
              </button>
            ) : null}
            {onlySale ? (
              <button
                type="button"
                onClick={() => setOnlySale(false)}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground cursor-pointer"
              >
                On sale <X className="h-3 w-3" />
              </button>
            ) : null}
            {maxPrice < 200 ? (
              <button
                type="button"
                onClick={() => setMaxPrice(200)}
                className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground cursor-pointer"
              >
                Under ${maxPrice} <X className="h-3 w-3" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              Reset all
            </button>
          </div>
        ) : null}

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
            <p className="text-base font-bold text-foreground">No matching items</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing filters or browsing another category.
            </p>
            <div className="mt-5 flex gap-2">
              <Button onClick={clearAllFilters}>Reset Filters</Button>
              <Button variant="outline" onClick={() => navigate('/shop')}>
                All Products
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile-friendly Filter Sheet */}
      <Sheet open={filterOpen} onClose={() => setFilterOpen(false)} title="Filter Products" side="bottom">
        <div className="space-y-6 p-5">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => selectCategory('all')}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  activeCategory === 'all'
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'border border-border bg-surface-subtle text-foreground hover:bg-muted',
                )}
              >
                All ({PRODUCTS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategory(cat.id)}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    activeCategory === cat.id
                      ? 'bg-primary text-primary-foreground shadow-xs'
                      : 'border border-border bg-surface-subtle text-foreground hover:bg-muted',
                  )}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Availability</p>
            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm font-medium">
              <span>In stock only</span>
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm font-medium">
              <span>On sale items</span>
              <input
                type="checkbox"
                checked={onlySale}
                onChange={(e) => setOnlySale(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
            </label>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Max Price</p>
              <span className="text-sm font-bold text-primary">
                {maxPrice >= 200 ? 'Any' : `$${maxPrice}`}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-[11px] text-muted-foreground">
              <span>$10</span>
              <span>$100</span>
              <span>$200+</span>
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <Button variant="outline" className="flex-1" onClick={clearAllFilters}>
              Reset
            </Button>
            <Button className="flex-1" onClick={() => setFilterOpen(false)}>
              Show {filtered.length} Items
            </Button>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
