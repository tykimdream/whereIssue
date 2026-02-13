import { Award, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface BadgeCardProps {
  name: string;
  description: string;
  category: string;
  earned: boolean;
  earnedAt?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  GENERAL: 'from-blue-400 to-blue-600',
  MILESTONE: 'from-amber-400 to-amber-600',
  STREAK: 'from-orange-400 to-red-500',
  SPECIAL: 'from-purple-400 to-purple-600',
};

export function BadgeCard({ name, description, category, earned, earnedAt }: BadgeCardProps) {
  const gradient = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.GENERAL;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={cn(
            'flex flex-col items-center gap-2 rounded-xl p-4 text-center transition-all',
            earned
              ? 'bg-card shadow-sm hover:shadow-md'
              : 'bg-muted/50 opacity-50',
          )}
        >
          <div
            className={cn(
              'flex h-12 w-12 items-center justify-center rounded-full',
              earned
                ? `bg-gradient-to-br ${gradient} text-white shadow-lg`
                : 'bg-muted text-muted-foreground',
            )}
          >
            {earned ? (
              <Award className="h-6 w-6" />
            ) : (
              <Lock className="h-5 w-5" />
            )}
          </div>
          <span className={cn('text-xs font-medium', !earned && 'text-muted-foreground')}>
            {name}
          </span>
          {earned && earnedAt && (
            <span className="text-[10px] text-muted-foreground">
              {new Date(earnedAt).toLocaleDateString('ko-KR')}
            </span>
          )}
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p className="text-sm">{description}</p>
      </TooltipContent>
    </Tooltip>
  );
}
