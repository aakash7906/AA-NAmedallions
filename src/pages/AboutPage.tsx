import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clock, HeartHandshake, MapPin, RotateCcw, Truck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { STORE_INFO } from '@/data/catalog';

const STATS = [
  { value: '35+', label: 'Years Serving NYC' },
  { value: '1,900+', label: 'Storefront Items' },
  { value: '99%', label: 'Same-Day Dispatch' },
  { value: '21-Day', label: 'Easy Returns' },
];

const HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Recovery Specialists',
    text: 'Curated AA, NA, and 12-step medallions, books, and daily meditation readers.',
  },
  {
    icon: HeartHandshake,
    title: 'Community First',
    text: 'Welcoming space supporting healing, hope, and sober milestones for every journey.',
  },
  {
    icon: Truck,
    title: 'Fast Shipping',
    text: 'Standard orders placed before 2 PM ship the same day. FedEx cutoff is 1 PM.',
  },
  {
    icon: RotateCcw,
    title: 'Simple Returns',
    text: '21-day returns on unused medallions, jewelry, and gifts — no restocking fee.',
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-6 sm:px-6 sm:py-10">
      {/* Hero banner */}
      <section className="overflow-hidden rounded-3xl border border-border bg-card lg:grid lg:grid-cols-2">
        <div className="flex flex-col justify-center bg-cream p-6 sm:p-10">
          <Badge variant="default" className="mb-3 w-fit">Since 1990 · NYC</Badge>
          <h1 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            {STORE_INFO.tagline}.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-cream-foreground/85">
            {STORE_INFO.name} is a health, wellness, and recovery shop operated by {STORE_INFO.legalName}. For over 35 years, we have provided medallions, literature, crystals, candles, and gifts that encourage healing and hope.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link to="/shop">
              <Button>
                Shop Collection <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Visit Store</Button>
            </Link>
          </div>
        </div>
        <div className="relative min-h-[260px] bg-inverted">
          <img
            src="/brand/hero-medallions.jpg"
            alt="Recovery medallions at Choices Books & Gifts"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-card p-5 text-center"
          >
            <p className="font-display text-2xl font-semibold text-primary sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs font-medium text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Highlights */}
      <section className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-foreground">{title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Store Card */}
      <section className="rounded-3xl bg-primary p-6 text-primary-foreground sm:flex sm:items-center sm:justify-between sm:p-8">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold">Visit Us on the Upper East Side</h2>
          <p className="flex items-center gap-2 text-sm text-primary-foreground/85">
            <MapPin className="h-4 w-4 shrink-0" />
            {STORE_INFO.address}, {STORE_INFO.addressLine2}
          </p>
          <p className="flex items-center gap-2 text-xs text-primary-foreground/80">
            <Clock className="h-4 w-4 shrink-0" />
            Mon–Fri 11–7 · Sat–Sun 11–6
          </p>
        </div>
        <Link to="/bulk-orders" className="mt-5 inline-block sm:mt-0">
          <Button variant="secondary" size="lg">
            Group &amp; Bulk Orders
          </Button>
        </Link>
      </section>
    </div>
  );
}
