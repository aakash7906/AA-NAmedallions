import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PRODUCTS } from '@/data/catalog';
import { cn, formatPrice } from '@/lib/utils';
import type { CategoryId, Product } from '@/types/store';

const FILTERS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'aa-medallions', label: 'AA Coins' },
  { id: 'na-medallions', label: 'NA Coins' },
  { id: 'jewelry', label: 'Jewelry' },
  { id: 'books', label: 'Books' },
  { id: 'cards', label: 'Cards' },
  { id: 'crystals-spiritual', label: 'Crystals' },
  { id: 'gifts', label: 'Gifts' },
];

export function GalleryPage() {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all');
  const [selected, setSelected] = useState<Product | null>(null);

  const items = useMemo(() => {
    const pool =
      filter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === filter || p.categories.includes(filter));
    return pool.slice(0, 24);
  }, [filter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5">
        <Badge variant="accent" className="mb-2">Visual Showcase</Badge>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Gallery
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tap any piece to inspect closer and shop directly.
        </p>
      </div>

      {/* Filter pills */}
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              filter === f.id
                ? 'bg-primary text-primary-foreground'
                : 'border border-border bg-card text-foreground hover:bg-muted',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Aesthetic grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-media-bg text-left cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-overlay-strong via-overlay/80 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <p className="line-clamp-1 text-xs font-semibold text-hero-foreground">{item.title}</p>
              <p className="text-[11px] font-bold text-secondary">{formatPrice(item.price)}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-overlay-strong p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-square w-full bg-media-bg p-6">
              <img
                src={selected.image}
                alt={selected.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="space-y-3 p-5">
              <div>
                <h2 className="text-base font-bold text-foreground">{selected.title}</h2>
                <p className="mt-1 text-lg font-bold text-primary">{formatPrice(selected.price)}</p>
              </div>
              <Link to={`/product/${selected.handle}`} onClick={() => setSelected(null)} className="block">
                <Button size="lg" className="w-full">
                  View Product Details <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
