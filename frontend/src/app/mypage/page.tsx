'use client';

import { useState } from 'react';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { User, Clock, Award, Settings, LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { StockBadge } from '@/components/stock-badge';
import { QuantityBadge } from '@/components/quantity-badge';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Progress } from '@/components/ui/progress';
import { LoginDialog } from '@/components/login-dialog';
import { BadgeCard } from '@/components/badge-card';
import { StreakIndicator } from '@/components/streak-indicator';
import { useAuth } from '@/hooks/use-auth';
import { useAllBadges, useMyBadges, useMyStats } from '@/hooks/use-gamification';
import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import type { StockStatus, QuantityLevel } from '@/lib/constants';

interface UserProfile {
  id: string;
  email: string | null;
  name: string | null;
  nickname: string | null;
  profileImage: string | null;
  role: string;
  createdAt: string;
  reportCount: number;
  badgeCount: number;
  currentStreak: number;
  longestStreak: number;
}

interface MyReport {
  id: string;
  status: string;
  quantity: string;
  comment: string | null;
  createdAt: string;
  product: { name: string; slug: string };
  store: { name: string; slug: string; address: string };
}

interface MyReportsResponse {
  items: MyReport[];
  total: number;
  page: number;
  totalPages: number;
}

export default function MyPage() {
  const { user, backendToken, isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['user', 'me'],
    queryFn: () => apiFetch<UserProfile>('/users/me', { token: backendToken }),
    enabled: !!backendToken,
  });

  const { data: allBadges } = useAllBadges();
  const { data: myBadges } = useMyBadges(backendToken);
  const { data: stats } = useMyStats(backendToken);

  const earnedBadgeCodes = new Set(
    myBadges?.map((ub) => ub.badge.code) ?? [],
  );
  const earnedBadgeMap = new Map(
    myBadges?.map((ub) => [ub.badge.code, ub.earnedAt]) ?? [],
  );

  const [page, setPage] = useState(1);
  const { data: reports, isLoading: reportsLoading } = useQuery({
    queryKey: ['user', 'me', 'reports', page],
    queryFn: () =>
      apiFetch<MyReportsResponse>('/users/me/reports', {
        token: backendToken,
        params: { page, limit: 10 },
      }),
    enabled: !!backendToken,
  });

  if (authLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-48 w-full rounded-lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <User className="h-7 w-7 text-muted-foreground" />
        </div>
        <h1 className="text-lg font-semibold">로그인이 필요합니다</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          로그인하면 제보 기록과 배지를 확인할 수 있어요
        </p>
        <LoginDialog>
          <Button className="mt-4">로그인하기</Button>
        </LoginDialog>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user?.image ?? undefined} alt={user?.name ?? '프로필'} />
            <AvatarFallback>
              <User className="h-8 w-8" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h1 className="text-lg font-bold">{profile?.nickname ?? user?.name ?? '사용자'}</h1>
            {profile?.email && (
              <p className="text-sm text-muted-foreground">{profile.email}</p>
            )}
            <div className="mt-2 flex items-center gap-4 text-sm">
              <div>
                <span className="font-semibold text-primary">{profile?.reportCount ?? 0}</span>
                <span className="ml-1 text-muted-foreground">제보</span>
              </div>
              <div>
                <span className="font-semibold text-primary">{profile?.badgeCount ?? 0}</span>
                <span className="ml-1 text-muted-foreground">배지</span>
              </div>
              <StreakIndicator streak={profile?.currentStreak ?? 0} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="reports">
        <TabsList className="w-full">
          <TabsTrigger value="reports" className="flex-1">
            <Clock className="mr-1 h-4 w-4" />
            내 제보
          </TabsTrigger>
          <TabsTrigger value="badges" className="flex-1">
            <Award className="mr-1 h-4 w-4" />
            배지
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex-1">
            <Settings className="mr-1 h-4 w-4" />
            설정
          </TabsTrigger>
        </TabsList>

        {/* My Reports Tab */}
        <TabsContent value="reports" className="space-y-2">
          {reportsLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-16 rounded-lg" />
              ))}
            </div>
          ) : reports?.items.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              아직 제보한 내역이 없습니다.
            </div>
          ) : (
            <>
              {reports?.items.map((report) => (
                <Card key={report.id}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/products/${report.product.slug}`}
                            className="truncate font-medium hover:underline"
                          >
                            {report.product.name}
                          </Link>
                          <StockBadge status={report.status as StockStatus} />
                          {report.status === 'IN_STOCK' && report.quantity !== 'UNKNOWN' && (
                            <QuantityBadge level={report.quantity as QuantityLevel} />
                          )}
                        </div>
                        <Link
                          href={`/stores/${report.store.slug}`}
                          className="text-sm text-muted-foreground hover:underline"
                        >
                          {report.store.name}
                        </Link>
                      </div>
                      <time className="shrink-0 text-xs text-muted-foreground">
                        {new Date(report.createdAt).toLocaleDateString('ko-KR')}
                      </time>
                    </div>
                    {report.comment && (
                      <p className="mt-1 text-xs text-muted-foreground">{report.comment}</p>
                    )}
                  </CardContent>
                </Card>
              ))}

              {reports && reports.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-4">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="rounded border px-3 py-1 text-sm disabled:opacity-50"
                  >
                    이전
                  </button>
                  <span className="text-sm text-muted-foreground">
                    {page} / {reports.totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(reports.totalPages, p + 1))}
                    disabled={page === reports.totalPages}
                    className="rounded border px-3 py-1 text-sm disabled:opacity-50"
                  >
                    다음
                  </button>
                </div>
              )}
            </>
          )}
        </TabsContent>

        {/* Badges Tab */}
        <TabsContent value="badges" className="space-y-4">
          {stats && (
            <Card>
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">획득한 배지</span>
                  <span className="font-medium">
                    {stats.badges.length} / {allBadges?.length ?? 0}
                  </span>
                </div>
                <Progress
                  value={
                    allBadges?.length
                      ? (stats.badges.length / allBadges.length) * 100
                      : 0
                  }
                />
                {stats.currentStreak > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">현재 연속 제보</span>
                    <StreakIndicator streak={stats.currentStreak} />
                  </div>
                )}
                {stats.longestStreak > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">최장 연속 제보</span>
                    <span className="font-medium">{stats.longestStreak}일</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <TooltipProvider>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {allBadges?.map((badge) => (
                <BadgeCard
                  key={badge.id}
                  name={badge.name}
                  description={badge.description}
                  category={badge.category}
                  earned={earnedBadgeCodes.has(badge.code)}
                  earnedAt={earnedBadgeMap.get(badge.code) as string | undefined}
                />
              ))}
            </div>
          </TooltipProvider>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm font-medium">가입일</p>
              <p className="text-sm text-muted-foreground">
                {profile?.createdAt
                  ? new Date(profile.createdAt).toLocaleDateString('ko-KR')
                  : '-'}
              </p>
            </CardContent>
          </Card>
          <Button
            variant="outline"
            className="w-full text-destructive"
            onClick={() => signOut({ callbackUrl: '/' })}
          >
            <LogOut className="mr-2 h-4 w-4" />
            로그아웃
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
