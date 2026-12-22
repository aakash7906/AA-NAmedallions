import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CATEGORIES, getTotalSiteItemCount } from '@/data/catalog';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter(
      (cat) =>
        cat.label.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q) ||
        cat.subcategories.some((s) => s.label.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center justify-between gap-3 sm:justify-start">
          <h1 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            All Categories
          </h1>
          <Badge variant="accent" className="shrink-0 text-[10px]">
            {getTotalSiteItemCount().toLocaleString()}+ Total Items
          </Badge>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="category-filter"
            name="category-filter"
            aria-label="Filter categories"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories…"
            className="rounded-full pl-10"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card py-16 text-center">
          <p className="text-sm font-semibold text-foreground">No categories match &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-2 text-xs font-semibold text-primary hover:underline cursor-pointer"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
          {filtered.map((cat) => (
            <section
              key={cat.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <Link
                to={`/shop/${cat.id}`}
                className="group flex items-center gap-4 border-b border-border/70 p-4 transition-colors hover:bg-muted/40"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-media-bg p-2 sm:h-24 sm:w-24">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate text-base font-bold text-foreground sm:text-lg">
                      {cat.label}
                    </h2>
                    <Badge variant="muted">{cat.totalOnSite}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{cat.tagline}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Browse all <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>

              <div className="flex flex-wrap gap-2 p-4">
                {cat.subcategories.map((sub) => (
                  <Link
                    key={sub.handle}
                    to={`/shop/${cat.id}?sub=${encodeURIComponent(sub.handle)}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"
                  >
                    <span>{sub.label}</span>
                    <span className="text-[10px] text-muted-foreground">{sub.count}</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
