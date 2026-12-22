import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { useStore } from '@/context/StoreContext';
import { STORE_INFO } from '@/data/catalog';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    subtotal,
    cartCount,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFreeShip = Math.max(0, STORE_INFO.freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / STORE_INFO.freeShippingThreshold) * 100);

  return (
    <Sheet
      open={isCartOpen}
      onClose={() => setCartOpen(false)}
      title={`Your Bag (${cartCount})`}
      subtitle="Same-day dispatch before 2 PM"
    >
      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-foreground">Your bag is empty</h3>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Explore sobriety medallions, recovery books, cards, and gifts.
          </p>
          <Link to="/shop" onClick={() => setCartOpen(false)} className="mt-6">
            <Button>
              Start Shopping
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="flex h-full flex-col">
          {/* Free shipping progress */}
          <div className="border-b border-border bg-cream px-5 py-3">
            <div className="flex items-center gap-2 text-xs font-medium text-cream-foreground">
              <Truck className="h-4 w-4 shrink-0 text-primary" />
              {remainingForFreeShip > 0 ? (
                <span>
                  Add <strong>{formatPrice(remainingForFreeShip)}</strong> more for free US shipping
                </span>
              ) : (
                <span className="font-semibold text-success">You unlocked free US standard shipping</span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <ul className="flex-1 divide-y divide-border px-5">
            {cart.map((item) => (
              <li key={item.key} className="flex gap-3.5 py-4">
                <Link
                  to={`/product/${item.handle}`}
                  onClick={() => setCartOpen(false)}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-media-bg"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain p-1.5"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.handle}`}
                      onClick={() => setCartOpen(false)}
                      className="line-clamp-2 text-sm font-semibold leading-tight text-foreground hover:text-primary"
                    >
                      {item.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label="Remove item"
                      className="shrink-0 p-1 text-muted-foreground hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {item.variant ? (
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.variant}</p>
                  ) : null}
                  {item.milestoneNote ? (
                    <p className="mt-0.5 text-xs font-medium text-primary">Note: {item.milestoneNote}</p>
                  ) : null}

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="inline-flex items-center rounded-full border border-border bg-background">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 items-center justify-center text-foreground hover:bg-muted rounded-l-full cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-7 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 items-center justify-center text-foreground hover:bg-muted rounded-r-full cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-foreground">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Footer CTA */}
          <div className="border-t border-border bg-card px-5 py-4 pb-safe">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-base font-bold text-foreground">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex flex-col gap-2">
              <Link to="/bag" onClick={() => setCartOpen(false)}>
                <Button size="lg" className="w-full">
                  Checkout
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/bulk-orders" onClick={() => setCartOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">
                  Ordering for a group? Bulk Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Sheet>
  );
}
