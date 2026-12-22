import { useEffect, useState } from 'react';
import { STORE_INFO } from '@/data/catalog';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export function SplashScreen({ onComplete, durationMs = 1400 }: SplashScreenProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), Math.max(400, durationMs - 300));
    const doneTimer = window.setTimeout(onComplete, durationMs);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs, onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading Choices Books & Gifts"
      className={cn(
        'fixed inset-0 z-[70] flex flex-col items-center justify-between bg-background px-6 py-12 text-foreground transition-opacity duration-300',
        fading ? 'opacity-0' : 'opacity-100',
      )}
    >
      <div />

      <div className="flex flex-col items-center text-center">
        <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-border bg-card p-3 shadow-md">
          <img
            src="https://www.choicesgifts.com/cdn/shop/files/NEW_LOGO.png"
            onError={(e) => {
              e.currentTarget.src = '/brand/choices-logo-arched.png';
            }}
            alt="Choices Books & Gifts"
            className="h-full w-full object-contain dark:brightness-0 dark:invert"
          />
        </div>

        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
          {STORE_INFO.name}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-muted-foreground">
          {STORE_INFO.tagline}
        </p>
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="h-1 w-28 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
        </div>
        <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
          Est. 1990 · NYC
        </p>
      </div>
    </div>
  );
}
