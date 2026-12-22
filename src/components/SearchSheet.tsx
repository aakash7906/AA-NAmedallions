import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Sheet } from '@/components/ui/sheet';
import { CATEGORIES } from '@/data/catalog';
import { semanticSearchProducts } from '@/lib/aiEngine';
import { formatPrice } from '@/lib/utils';

interface SearchSheetProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_TERMS = [
  '1 Year AA medallion',
  'Funny gift for sponsee under $20',
  'Glow in the dark NA coin',
  'Bronze',
  'Tricolor',
  'Big Book',
  'Crystal',
];

export function SearchSheet({ open, onClose }: SearchSheetProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const { products: matches, intentTags } = useMemo(
    () => semanticSearchProducts(query, 10),
    [query],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <Sheet open={open} onClose={onClose} title="Search Catalog" side="bottom">
      <div className="space-y-5 p-5">
        <form onSubmit={handleSubmit} className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="global-search"
            name="global-search"
            aria-label="Search products"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try: 'funny gift for sponsee under $20' or '1 year AA'…"
            className="h-12 rounded-full pl-10 pr-24"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Quick suggestions */}
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Popular Searches
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Category shortcuts */}
        {!query.trim() ? (
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Browse Categories
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/shop/${cat.id}`}
                  onClick={onClose}
                  className="flex items-center gap-2 rounded-xl border border-border bg-card p-2 transition-colors hover:border-primary"
                >
                  <img
                    src={cat.image}
                    alt={cat.shortLabel}
                    className="h-9 w-9 shrink-0 rounded-lg bg-media-bg object-contain p-0.5"
                  />
                  <span className="truncate text-xs font-semibold text-foreground">{cat.shortLabel}</span>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {/* Live results */}
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {query.trim() ? `Results (${matches.length})` : 'Featured Picks'}
              </p>
              {query.trim() && intentTags.length > 0 ? (
                <Badge variant="secondary" className="gap-1 text-[10px]">
                  <Sparkles className="h-2.5 w-2.5" />
                  {intentTags.join(' · ')}
                </Badge>
              ) : null}
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary cursor-pointer"
            >
              View all <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {matches.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
              No items found for &ldquo;{query}&rdquo;. Try another keyword.
            </p>
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {matches.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.handle}`}
                  onClick={onClose}
                  className="flex items-center gap-3 p-3 transition-colors hover:bg-muted/60"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-12 w-12 shrink-0 rounded-lg bg-media-bg object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{p.title}</p>
                    <p className="text-xs text-muted-foreground">{p.vendor}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-primary">{formatPrice(p.price)}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Sheet>
  );
}
