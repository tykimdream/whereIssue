import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';

interface Badge {
  id: string;
  code: string;
  name: string;
  description: string;
  iconUrl: string | null;
  category: string;
  threshold: number;
}

interface UserBadge {
  id: string;
  badge: Badge;
  earnedAt: string;
}

interface UserStats {
  totalReports: number;
  badges: Array<Badge & { earnedAt: string }>;
  currentStreak: number;
  longestStreak: number;
}

export function useAllBadges() {
  return useQuery({
    queryKey: ['badges', 'all'],
    queryFn: () => apiFetch<Badge[]>('/badges'),
  });
}

export function useMyBadges(token?: string) {
  return useQuery({
    queryKey: ['badges', 'me'],
    queryFn: () => apiFetch<UserBadge[]>('/badges/me', { token }),
    enabled: !!token,
  });
}

export function useMyStats(token?: string) {
  return useQuery({
    queryKey: ['badges', 'me', 'stats'],
    queryFn: () => apiFetch<UserStats>('/badges/me/stats', { token }),
    enabled: !!token,
  });
}
