import { Badge } from '@/components/ui/badge';
import { STOCK_STATUS, type StockStatus } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface StockBadgeProps {
  status: StockStatus;
  className?: string;
}

export function StockBadge({ status, className }: StockBadgeProps) {
  const config = STOCK_STATUS[status] ?? STOCK_STATUS.UNKNOWN;

  const variant =
    status === 'IN_STOCK'
      ? 'default'
      : status === 'SOLD_OUT'
        ? 'destructive'
        : 'secondary';

  const dotColor =
    status === 'IN_STOCK'
      ? 'bg-emerald-400'
      : status === 'SOLD_OUT'
        ? 'bg-red-400'
        : 'bg-neutral-400';

  return (
    <Badge variant={variant} className={cn('gap-1.5', className)}>
      <span className="relative flex h-2 w-2">
        {status === 'IN_STOCK' && (
          <span className={cn('absolute inline-flex h-full w-full animate-ping rounded-full opacity-75', dotColor)} />
        )}
        <span className={cn('relative inline-flex h-2 w-2 rounded-full', dotColor)} />
      </span>
      {config.label}
    </Badge>
  );
}
