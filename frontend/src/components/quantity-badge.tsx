import { cn } from '@/lib/utils';
import { QUANTITY_LEVEL, type QuantityLevel } from '@/lib/constants';

interface QuantityBadgeProps {
  level: QuantityLevel;
  className?: string;
}

export function QuantityBadge({ level, className }: QuantityBadgeProps) {
  const config = QUANTITY_LEVEL[level] ?? QUANTITY_LEVEL.UNKNOWN;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        config.color,
        className,
      )}
    >
      {config.label}
    </span>
  );
}
