import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStore } from '@/context/StoreContext';
import {
  getCategoryById,
  getProductByHandle,
  getRelatedProducts,
} from '@/data/catalog';
import {
  generateEngravingSuggestions,
  getSmartGiftBundle,
  type MessageTone,
} from '@/lib/aiEngine';
import { cn, formatPrice, getDiscountPercent } from '@/lib/utils';

type DetailTab = 'details' | 'shipping' | 'returns';

export function ProductDetailPage() {
  const { handle } = useParams<{ handle: string }>();
  const navigate = useNavigate();
  const product = getProductByHandle(handle);

  const { addToCart, toggleWishlist, isWishlisted, setCartOpen } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product?.variants[0] ?? '',
  );
  const [milestoneNote, setMilestoneNote] = useState('');
  const [aiTone, setAiTone] = useState<MessageTone>('Heartfelt');
  const [aiMilestone, setAiMilestone] = useState('1 Year');
  const [showAiNotes, setShowAiNotes] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<DetailTab>('details');

  const categoryMeta = getCategoryById(product?.category);
  const related = useMemo(() => (product ? getRelatedProducts(product, 6) : []), [product]);
  const smartBundle = useMemo(() => (product ? getSmartGiftBundle(product) : null), [product]);
  const aiSuggestions = useMemo(
    () => (product ? generateEngravingSuggestions(product, aiTone, aiMilestone || '1 Year') : []),
    [product, aiTone, aiMilestone],
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-foreground">Product not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This item may have moved or is no longer available.
        </p>
        <Link to="/shop" className="mt-6 inline-block">
          <Button>Browse All Products</Button>
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const variantValue =
    product.variants.length > 0
      ? selectedVariant && product.variants.includes(selectedVariant)
        ? selectedVariant
        : product.variants[0]
      : undefined;
  const images = product.images.length > 0 ? product.images : [product.image];
  const currentImg = images[activeImage] ?? images[0];

  const handleAdd = () => {
    addToCart(product, {
      quantity,
      variant: variantValue,
      milestoneNote: product.supportsEngraving ? milestoneNote : undefined,
    });
  };

  const handleBuyNow = () => {
    handleAdd();
    setCartOpen(true);
  };

  return (
    <div className="pb-20 lg:pb-16">
      {/* Top breadcrumb bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {categoryMeta ? (
          <Link
            to={`/shop/${categoryMeta.id}`}
            className="text-xs font-semibold text-primary hover:underline"
          >
            {categoryMeta.label}
          </Link>
        ) : null}
      </div>

      {/* Main layout */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-media-bg cursor-zoom-in"
            >
              <img
                src={currentImg}
                alt={product.title}
                className="h-full w-full object-contain p-6 transition-transform duration-300 hover:scale-105"
              />
              {discount > 0 ? (
                <Badge variant="destructive" className="absolute left-4 top-4">
                  Save {discount}%
                </Badge>
              ) : null}
              {!product.available ? (
                <Badge variant="muted" className="absolute right-4 top-4">
                  Out of Stock
                </Badge>
              ) : null}
            </button>

            {images.length > 1 ? (
              <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={cn(
                      'h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 bg-media-bg p-1.5 transition-all cursor-pointer sm:h-20 sm:w-20',
                      idx === activeImage ? 'border-primary shadow-sm' : 'border-border opacity-75 hover:opacity-100',
                    )}
                  >
                    <img src={src} alt="" className="h-full w-full object-contain" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Info & actions */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {product.vendor}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-foreground">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                {product.rating.toFixed(1)}
                <span className="font-normal text-muted-foreground">({product.reviewCount})</span>
              </span>
            </div>

            <h1 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              {product.title}
            </h1>

            {/* Price row */}
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-2xl font-bold text-primary sm:text-3xl">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice ? (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              ) : null}
              {product.available ? (
                <Badge variant="success" className="ml-auto">
                  <Check className="mr-1 h-3 w-3" /> In stock
                </Badge>
              ) : (
                <Badge variant="muted" className="ml-auto">
                  Restocking soon
                </Badge>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>

            {/* Variant Selector */}
            {product.variants.length > 0 ? (
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-foreground">
                    {product.variantLabel || 'Select Option'}
                  </span>
                  <span className="font-semibold text-primary">{variantValue}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedVariant(opt)}
                      className={cn(
                        'rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer',
                        variantValue === opt
                          ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                          : 'border-border bg-card text-foreground hover:border-primary/50',
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Optional Milestone / Gift Note + AI Message Generator */}
            {product.supportsEngraving || product.category === 'cards' ? (
              <div className="mt-5 rounded-2xl border border-border bg-surface-subtle p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="milestone-note" className="block text-xs font-bold text-foreground">
                    {product.category === 'cards' ? 'Inside Card Message' : 'Milestone / Gift Note'}{' '}
                    <span className="font-normal text-muted-foreground">(Optional)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowAiNotes((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/20 cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    {showAiNotes ? 'Hide AI Ideas' : 'AI Message Ideas'}
                  </button>
                </div>

                <Input
                  id="milestone-note"
                  value={milestoneNote}
                  onChange={(e) => setMilestoneNote(e.target.value)}
                  placeholder={
                    product.category === 'cards'
                      ? 'Write a personal note or pick an AI suggestion below'
                      : 'e.g. 5 Years Proud · Happy Anniversary'
                  }
                  maxLength={product.category === 'cards' ? 140 : 60}
                />

                {showAiNotes ? (
                  <div className="space-y-2 rounded-xl border border-border bg-card p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex gap-1">
                        {(['Heartfelt', 'Traditional', 'Lighthearted'] as MessageTone[]).map((tone) => (
                          <button
                            key={tone}
                            type="button"
                            onClick={() => setAiTone(tone)}
                            className={cn(
                              'rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                              aiTone === tone
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground hover:text-foreground',
                            )}
                          >
                            {tone}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={aiMilestone}
                        onChange={(e) => setAiMilestone(e.target.value)}
                        aria-label="Milestone"
                        placeholder="Milestone (e.g. 1 Year)"
                        className="h-7 w-28 rounded-full border border-border bg-background px-2.5 text-[11px] text-foreground"
                      />
                    </div>
                    <div className="grid gap-1.5">
                      {aiSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => setMilestoneNote(suggestion)}
                          className="rounded-lg border border-border bg-surface-subtle px-2.5 py-1.5 text-left text-xs text-foreground transition-colors hover:border-primary hover:bg-accent cursor-pointer"
                        >
                          &ldquo;{suggestion}&rdquo;
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Desktop Qty + Actions */}
            <div className="mt-6 hidden items-center gap-3 lg:flex">
              <div className="inline-flex h-12 items-center rounded-full border border-border bg-card px-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-9 text-center text-sm font-bold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-muted cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                size="lg"
                className="flex-1"
                disabled={!product.available}
                onClick={handleAdd}
              >
                {product.available ? `Add to Bag · ${formatPrice(product.price * quantity)}` : 'Sold Out'}
              </Button>

              <Button
                size="lg"
                variant="secondary"
                disabled={!product.available}
                onClick={handleBuyNow}
              >
                Buy Now
              </Button>

              <Button
                size="icon"
                variant="outline"
                className="h-12 w-12 shrink-0"
                onClick={() => toggleWishlist(product.id, product.title)}
                aria-label={saved ? 'Remove from saved' : 'Save item'}
              >
                <Heart className={cn('h-5 w-5', saved && 'fill-destructive text-destructive')} />
              </Button>
            </div>

            {/* Mobile Qty row */}
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-2.5 lg:hidden">
              <span className="text-sm font-semibold text-foreground">Quantity</span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-foreground cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-7 text-center text-sm font-bold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-foreground cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl border border-border bg-card p-2.5">
                <Truck className="mx-auto mb-1 h-4 w-4 text-primary" />
                <p className="text-[11px] font-semibold text-foreground">Same-Day Ship</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-2.5">
                <RotateCcw className="mx-auto mb-1 h-4 w-4 text-primary" />
                <p className="text-[11px] font-semibold text-foreground">21-Day Return</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-2.5">
                <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-primary" />
                <p className="text-[11px] font-semibold text-foreground">35+ Yrs NYC</p>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-6 rounded-2xl border border-border bg-card overflow-hidden">
              <div className="grid grid-cols-3 border-b border-border bg-surface-subtle p-1">
                {(['details', 'shipping', 'returns'] as DetailTab[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={cn(
                      'rounded-xl py-2 text-xs font-semibold capitalize transition-colors cursor-pointer',
                      tab === t
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="p-4 text-sm leading-relaxed text-muted-foreground">
                {tab === 'details' ? (
                  <p>{product.description}</p>
                ) : tab === 'shipping' ? (
                  <p>
                    Orders placed before 2 PM ship same day (~99% of the time). Choose USPS Standard (3–7 days), Priority (2–5 days), FedEx Express (1 PM cutoff), or free pickup at 220 East 78th St, NYC.
                  </p>
                ) : (
                  <p>
                    21-day return window for unused medallions, jewelry, and gifts in original packaging with no restocking fee. Books, greeting cards, and custom/personalized items are final sale.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* AI Complete the Milestone Gift Bundle */}
        {smartBundle && smartBundle.items.length > 0 ? (
          <section className="mt-10 rounded-3xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge variant="secondary" className="mb-2 gap-1">
                  <Sparkles className="h-3 w-3" /> AI Gift Bundler
                </Badge>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Complete the Milestone Gift
                </h2>
                <p className="mt-1 max-w-2xl text-xs text-muted-foreground sm:text-sm">
                  {smartBundle.reason}
                </p>
              </div>
              <Button
                size="sm"
                disabled={!product.available}
                onClick={() => {
                  handleAdd();
                  smartBundle.items.forEach((item) => addToCart(item));
                  setCartOpen(true);
                }}
              >
                Add Complete Bundle · {formatPrice(smartBundle.totalPrice)}
              </Button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[product, ...smartBundle.items].map((item, idx) => (
                <Link
                  key={item.id}
                  to={`/product/${item.handle}`}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-surface-subtle p-3 transition-colors hover:border-primary"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-14 w-14 shrink-0 rounded-xl bg-media-bg object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      {idx === 0 ? 'This Item' : 'AI Paired'}
                    </p>
                    <p className="truncate text-xs font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs font-bold text-primary">{formatPrice(item.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* Related Products */}
        {related.length > 0 ? (
          <section className="mt-12">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-foreground">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} compact />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Sticky mobile bottom CTA bar (tab bar is hidden on /product/*) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 px-4 pt-2.5 pb-safe backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2.5">
          <Button
            size="icon"
            variant="outline"
            className="h-11 w-11 shrink-0"
            onClick={() => toggleWishlist(product.id, product.title)}
            aria-label={saved ? 'Remove from saved' : 'Save item'}
          >
            <Heart className={cn('h-5 w-5', saved && 'fill-destructive text-destructive')} />
          </Button>
          <Button
            size="lg"
            className="h-11 flex-1"
            disabled={!product.available}
            onClick={handleAdd}
          >
            {product.available ? `Add · ${formatPrice(product.price * quantity)}` : 'Sold Out'}
          </Button>
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-overlay-strong p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Product image zoom"
        >
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card text-foreground cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={currentImg}
            alt={product.title}
            className="max-h-[85dvh] max-w-full rounded-2xl bg-media-bg object-contain p-4"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}
