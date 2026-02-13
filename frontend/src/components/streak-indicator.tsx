import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakIndicatorProps {
  streak: number;
  className?: string;
}

export function StreakIndicator({ streak, className }: StreakIndicatorProps) {
  if (streak <= 0) return null;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-600',
        className,
      )}
    >
      <Flame className="h-3.5 w-3.5" />
      <span>{streak}일 연속</span>
    </div>
  );
}
