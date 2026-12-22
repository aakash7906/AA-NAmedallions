import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { useStore } from '@/context/StoreContext';
import { SHIPPING_OPTIONS, STORE_INFO } from '@/data/catalog';
import { cn, formatPrice } from '@/lib/utils';

type CheckoutStep = 'bag' | 'details' | 'review' | 'confirmed';

interface DeliveryForm {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  notes: string;
}

export function BagCheckoutPage() {
  const {
    cart,
    subtotal,
    shippingId,
    shippingCost,
    orderTotal,
    setShippingId,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('bag');
  const [form, setForm] = useState<DeliveryForm>({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof DeliveryForm, string>>>({});
  const [orderRef, setOrderRef] = useState('');
  const [snapshotTotal, setSnapshotTotal] = useState(0);
  const [snapshotCount, setSnapshotCount] = useState(0);

  const selectedShipping =
    SHIPPING_OPTIONS.find((s) => s.id === shippingId) ?? SHIPPING_OPTIONS[0];
  const isPickup = shippingId === 'nyc-pickup';

  const validateDetails = (): boolean => {
    const next: Partial<Record<keyof DeliveryForm, string>> = {};
    if (!form.fullName.trim()) next.fullName = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid email required';
    if (!form.phone.trim()) next.phone = 'Required';
    if (!isPickup) {
      if (!form.street.trim()) next.street = 'Required';
      if (!form.city.trim()) next.city = 'Required';
      if (!form.zip.trim()) next.zip = 'Required';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePlaceOrder = () => {
    const ref = `CBG-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    setSnapshotTotal(orderTotal);
    setSnapshotCount(cart.reduce((s, i) => s + i.quantity, 0));
    clearCart();
    setStep('confirmed');
  };

  if (step === 'confirmed') {
    return (
      <div className="mx-auto max-w-lg px-4 py-14 text-center sm:py-20">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <Badge variant="success" className="mb-2">Demo Order Confirmed</Badge>
        <h1 className="font-display text-3xl font-semibold text-foreground">
          Thank you, {form.fullName.split(' ')[0] || 'Friend'}!
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Reference <strong className="text-foreground">{orderRef}</strong> · {snapshotCount} item(s) ·{' '}
          <strong className="text-primary">{formatPrice(snapshotTotal)}</strong>
        </p>
        <div className="mt-6 rounded-2xl border border-border bg-card p-4 text-left text-xs text-muted-foreground space-y-1.5">
          <p className="font-semibold text-foreground">
            {isPickup ? 'In-Store Pickup Ready' : selectedShipping.label}
          </p>
          <p>
            {isPickup
              ? `${STORE_INFO.address}, ${STORE_INFO.addressLine2}`
              : `${form.street}, ${form.city} ${form.state} ${form.zip}`}
          </p>
          <p>Confirmation sent to {form.email} (simulated preview — no charge made).</p>
        </div>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link to="/shop">
            <Button size="lg" className="w-full sm:w-auto">Continue Shopping</Button>
          </Link>
          <Link to="/">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">Back Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-foreground">Your bag is empty</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Add medallions, books, or gifts to try the checkout flow.
        </p>
        <Link to="/shop" className="mt-6 inline-block">
          <Button size="lg">
            Shop Catalog <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  const steps: { id: CheckoutStep; label: string }[] = [
    { id: 'bag', label: '1. Bag' },
    { id: 'details', label: '2. Delivery' },
    { id: 'review', label: '3. Review' },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Progress Steps */}
      <div className="mb-6 flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-2">
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            disabled={s.id === 'review' && step === 'bag'}
            onClick={() => {
              if (s.id === 'bag') setStep('bag');
              if (s.id === 'details') setStep('details');
              if (s.id === 'review' && validateDetails()) setStep('review');
            }}
            className={cn(
              'flex-1 rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed',
              step === s.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left main column */}
        <div className="space-y-4 lg:col-span-2">
          {step === 'bag' ? (
            <>
              <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
                {cart.map((item) => (
                  <div key={item.key} className="flex gap-4 p-4">
                    <Link
                      to={`/product/${item.handle}`}
                      className="h-20 w-20 shrink-0 rounded-2xl bg-media-bg p-1.5"
                    >
                      <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.handle}`}
                          className="line-clamp-2 text-sm font-semibold text-foreground hover:text-primary"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label="Remove item"
                          className="text-muted-foreground hover:text-destructive cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {item.variant ? <p className="text-xs text-muted-foreground">{item.variant}</p> : null}
                      {item.milestoneNote ? (
                        <p className="text-xs font-medium text-primary">Note: {item.milestoneNote}</p>
                      ) : null}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-border bg-background">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping Option */}
              <div className="rounded-3xl border border-border bg-card p-5">
                <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-foreground">
                  <Truck className="h-4 w-4 text-primary" /> Delivery Method
                </h2>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {SHIPPING_OPTIONS.map((opt) => {
                    const effectivePrice =
                      opt.freeOver && subtotal >= opt.freeOver ? 0 : opt.price;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setShippingId(opt.id)}
                        className={cn(
                          'flex items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                          shippingId === opt.id
                            ? 'border-primary bg-accent/60'
                            : 'border-border bg-surface-subtle hover:border-primary/40',
                        )}
                      >
                        <div>
                          <p className="text-xs font-bold text-foreground">{opt.label}</p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">{opt.eta}</p>
                        </div>
                        <span className="shrink-0 text-xs font-bold text-primary">
                          {effectivePrice === 0 ? 'Free' : formatPrice(effectivePrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}

          {step === 'details' ? (
            <div className="space-y-4 rounded-3xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-foreground">Contact &amp; Delivery</h2>
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Edit Bag
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-foreground">Full Name *</label>
                  <Input
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Alex Rivera"
                  />
                  {errors.fullName ? <p className="mt-1 text-xs text-destructive">{errors.fullName}</p> : null}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">Email *</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@example.com"
                  />
                  {errors.email ? <p className="mt-1 text-xs text-destructive">{errors.email}</p> : null}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-foreground">Phone *</label>
                  <Input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(212) 555-0148"
                  />
                  {errors.phone ? <p className="mt-1 text-xs text-destructive">{errors.phone}</p> : null}
                </div>
              </div>

              {isPickup ? (
                <div className="flex items-start gap-2.5 rounded-2xl bg-cream p-3.5 text-xs text-cream-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    Pickup at <strong>{STORE_INFO.address}, {STORE_INFO.addressLine2}</strong> ({STORE_INFO.neighborhood}).
                  </span>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-foreground">Street Address *</label>
                    <Input
                      value={form.street}
                      onChange={(e) => setForm({ ...form, street: e.target.value })}
                      placeholder="123 Park Ave, Apt 4B"
                    />
                    {errors.street ? <p className="mt-1 text-xs text-destructive">{errors.street}</p> : null}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">City *</label>
                    <Input
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="New York"
                    />
                    {errors.city ? <p className="mt-1 text-xs text-destructive">{errors.city}</p> : null}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">State</label>
                    <Input
                      value={form.state}
                      onChange={(e) => setForm({ ...form, state: e.target.value })}
                      placeholder="NY"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-foreground">ZIP Code *</label>
                    <Input
                      value={form.zip}
                      onChange={(e) => setForm({ ...form, zip: e.target.value })}
                      placeholder="10075"
                    />
                    {errors.zip ? <p className="mt-1 text-xs text-destructive">{errors.zip}</p> : null}
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-foreground">Order Notes</label>
                <Textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Optional anniversary date or gift note…"
                  rows={2}
                />
              </div>
            </div>
          ) : null}

          {step === 'review' ? (
            <div className="space-y-4 rounded-3xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-foreground">Review Your Order</h2>
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
              <div className="grid gap-3 rounded-2xl bg-surface-subtle p-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="font-bold text-foreground">Recipient</p>
                  <p className="text-muted-foreground">{form.fullName}</p>
                  <p className="text-muted-foreground">{form.email} · {form.phone}</p>
                </div>
                <div>
                  <p className="font-bold text-foreground">{selectedShipping.label}</p>
                  <p className="text-muted-foreground">
                    {isPickup
                      ? `${STORE_INFO.address}, ${STORE_INFO.addressLine2}`
                      : `${form.street}, ${form.city} ${form.state} ${form.zip}`}
                  </p>
                </div>
              </div>
              <div className="divide-y divide-border rounded-2xl border border-border">
                {cart.map((item) => (
                  <div key={item.key} className="flex items-center gap-3 p-3 text-xs">
                    <img src={item.image} alt="" className="h-12 w-12 rounded-lg bg-media-bg object-contain p-1" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-foreground">{item.title}</p>
                      <p className="text-muted-foreground">
                        Qty {item.quantity}{item.variant ? ` · ${item.variant}` : ''}
                      </p>
                    </div>
                    <span className="font-bold text-foreground">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <p className="rounded-xl bg-warning-soft px-3.5 py-2.5 text-[11px] font-medium text-warning">
                Frontend prototype only — no real payment or backend submission is processed.
              </p>
            </div>
          ) : null}
        </div>

        {/* Summary Card */}
        <aside className="h-fit rounded-3xl border border-border bg-card p-5 lg:sticky lg:top-24">
          <h2 className="text-base font-bold text-foreground">Order Summary</h2>
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd className="font-semibold text-foreground">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">{selectedShipping.label}</dt>
              <dd className="font-semibold text-foreground">
                {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-bold">
              <dt>Total</dt>
              <dd className="text-primary">{formatPrice(orderTotal)}</dd>
            </div>
          </dl>

          <div className="mt-5">
            {step === 'bag' ? (
              <Button size="lg" className="w-full" onClick={() => setStep('details')}>
                Continue to Delivery <ArrowRight className="h-4 w-4" />
              </Button>
            ) : step === 'details' ? (
              <Button
                size="lg"
                className="w-full"
                onClick={() => {
                  if (validateDetails()) setStep('review');
                }}
              >
                Review Order <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button size="lg" className="w-full" onClick={handlePlaceOrder}>
                Place Simulated Order
              </Button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
