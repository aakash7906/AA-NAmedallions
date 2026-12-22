import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/context/StoreContext';
import { cn, formatPrice, getDiscountPercent } from '@/lib/utils';
import type { Product } from '@/types/store';

interface ProductCardProps {
  product: Product;
  className?: string;
  compact?: boolean;
}

export function ProductCard({ product, className, compact = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.compareAtPrice);

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
        className,
      )}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-media-bg">
        <Link to={`/product/${product.handle}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1">
          {discount > 0 ? <Badge variant="destructive">-{discount}%</Badge> : null}
          {!product.available ? <Badge variant="muted">Sold Out</Badge> : null}
          {discount === 0 && product.isBestseller && product.available && !compact ? (
            <Badge variant="secondary">Popular</Badge>
          ) : null}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id, product.title);
          }}
          aria-label={saved ? 'Remove from saved items' : 'Save item'}
          className={cn(
            'absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 backdrop-blur-sm shadow-sm transition-transform active:scale-90 cursor-pointer',
            saved ? 'text-destructive' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
        </button>

        {/* Quick add button */}
        {product.available ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            aria-label={`Add ${product.title} to bag`}
            className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-all hover:bg-primary-hover active:scale-90 cursor-pointer"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
          </button>
        ) : null}
      </div>

      <Link
        to={`/product/${product.handle}`}
        className={cn('flex flex-1 flex-col gap-1.5', compact ? 'p-2.5' : 'p-3')}
      >
        <div className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
          <Star className="h-3 w-3 fill-gold text-gold" />
          <span className="text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
        </div>

        <h3
          className={cn(
            'line-clamp-2 font-semibold leading-snug text-foreground',
            compact ? 'text-xs' : 'text-[13px] sm:text-sm',
          )}
        >
          {product.title}
        </h3>

        <div className="mt-auto flex items-baseline gap-1.5 pt-1">
          <span className="text-sm font-bold text-primary sm:text-[15px]">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
