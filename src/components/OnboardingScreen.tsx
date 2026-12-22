import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface OnboardingScreenProps {
  onFinish: () => void;
}

interface OnboardingSlide {
  badge: string;
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  isContain?: boolean;
}

const SLIDES: OnboardingSlide[] = [
  {
    badge: '35+ Years · NYC Recovery Shop',
    title: 'Celebrate Every Milestone.',
    description:
      'Explore AA & NA medallions, recovery books, greeting cards, and thoughtful spiritual gifts curated for every step of the journey.',
    image: 'https://www.choicesgifts.com/cdn/shop/files/SLIDE_1.jpg',
    fallbackImage: '/brand/hero-medallions.jpg',
  },
  {
    badge: 'Handcrafted & Custom Coins',
    title: 'Bronze, Tricolor & Crystal Bling.',
    description:
      'From 24-hour chips to 65-year medallions—add custom milestone notes or generate heartfelt engraving ideas right on any product.',
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/AA-Medallion-Purple-Silver-Gold-Plated-Years-1-65-A46.png?width=720',
    fallbackImage: '/brand/sterling-feature.png',
    isContain: true,
  },
  {
    badge: 'Built-In Choices AI',
    title: 'Your Personal Gift & Group Concierge.',
    description:
      'Search naturally by budget or milestone, track sobriety anniversaries privately, and auto-build bulk quotes for meetings and clubs.',
    image:
      'https://cdn.shopify.com/s/files/1/0685/9435/files/NA-Black-Gold-and-Red-Medallion-Years-1-45-N36.png?width=720',
    fallbackImage: '/brand/holiday-banner.jpg',
    isContain: true,
  },
];

export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  const handleNext = () => {
    if (isLast) {
      onFinish();
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Choices Books & Gifts"
      className="fixed inset-0 z-[60] flex flex-col justify-between bg-background px-5 py-6 pt-safe pb-safe text-foreground sm:px-8"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="https://www.choicesgifts.com/cdn/shop/files/NEW_LOGO.png"
            onError={(e) => {
              e.currentTarget.src = '/brand/choices-logo-arched.png';
            }}
            alt="Choices Books & Gifts"
            className="h-8 w-8 rounded-lg object-contain dark:brightness-0 dark:invert"
          />
          <span className="font-display text-sm font-semibold text-foreground">
            Choices Books &amp; Gifts
          </span>
        </div>

        <button
          type="button"
          onClick={onFinish}
          className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Main Slide */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center py-4 text-center">
        <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-media-bg shadow-sm">
          <img
            key={current.image}
            src={current.image}
            onError={(e) => {
              e.currentTarget.src = current.fallbackImage;
            }}
            alt={current.title}
            className={cn(
              'h-full w-full transition-all duration-300',
              current.isContain ? 'object-contain p-6' : 'object-cover',
            )}
          />
        </div>

        <Badge variant="secondary" className="mb-3">
          {current.badge}
        </Badge>
        <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
          {current.title}
        </h2>
        <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {current.description}
        </p>
      </div>

      {/* Footer Controls */}
      <div className="mx-auto w-full max-w-md space-y-4">
        <div className="flex items-center justify-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setStep(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={cn(
                'h-2 rounded-full transition-all cursor-pointer',
                idx === step ? 'w-7 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground/50',
              )}
            />
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Button size="lg" onClick={handleNext} className="w-full rounded-full">
            {isLast ? 'Get Started' : 'Next'}
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
