import { cn } from '@/lib/utils';

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <img
        src={compact ? '/brand/choices-logo-arched.png' : '/brand/choices-logo.png'}
        alt="Choices Books & Gifts"
        className={cn(
          'object-contain transition-transform',
          compact ? 'h-9 w-9' : 'h-9 w-auto sm:h-10',
          inverted ? 'brightness-0 invert' : 'dark:brightness-0 dark:invert',
        )}
      />
      {compact ? (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-base font-semibold tracking-tight',
              inverted ? 'text-inverted-foreground' : 'text-foreground',
            )}
          >
            Choices
          </span>
          <span
            className={cn(
              'text-[10px] font-medium uppercase tracking-[0.14em]',
              inverted ? 'text-inverted-foreground/75' : 'text-muted-foreground',
            )}
          >
            Books &amp; Gifts
          </span>
        </span>
      ) : null}
    </span>
  );
}
