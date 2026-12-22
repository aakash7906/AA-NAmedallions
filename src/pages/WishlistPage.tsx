import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/catalog';

export function WishlistPage() {
  const { wishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Saved Items
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </div>

        {savedProducts.length > 0 ? (
          <Button
            size="sm"
            onClick={() => {
              for (const p of savedProducts) {
                if (p.available) addToCart(p);
              }
            }}
          >
            Add All to Bag
          </Button>
        ) : null}
      </div>

      {savedProducts.length === 0 ? (
        <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-20 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-primary">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="text-base font-bold text-foreground">Nothing saved yet</h2>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Tap the heart on any medallion, book, or gift to keep it handy.
          </p>
          <Link to="/shop" className="mt-6">
            <Button>
              Explore Catalog <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
