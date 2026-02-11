'use client';

import Link from 'next/link';
import { ArrowRight, TrendingUp, Clock, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductCard } from '@/components/product-card';
import { StockBadge } from '@/components/stock-badge';
import { QuantityBadge } from '@/components/quantity-badge';
import { EmptyState } from '@/components/empty-state';
import { useProducts } from '@/hooks/use-products';
import { useRecentReports } from '@/hooks/use-reports';
import type { StockStatus, QuantityLevel } from '@/lib/constants';

export default function HomePage() {
  const { data: trending, isLoading: trendingLoading } = useProducts({
    trending: true,
    limit: 8,
  });
  const { data: reports, isLoading: reportsLoading } = useRecentReports(10);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="-mx-4 -mt-4 rounded-b-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-blue-100/20 px-4 py-8">
        <img src="/logo.svg" className="mb-3 h-10 w-10" alt="" />
        <h1 className="text-2xl font-bold tracking-tight">
          요즘 뜨는 상품,
          <br />
          어디서 살 수 있을까?
        </h1>
        <p className="mt-2 text-muted-foreground">
          내 주변 카페와 매장의 인기 상품 재고를 실시간으로 확인하세요.
        </p>
      </section>

      {/* Trending Products */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold">지금 뜨는 상품</h2>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/products?trending=true">
              전체 보기
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {trendingLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {trending?.items.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                slug={product.slug}
                category={product.category}
                imageUrl={product.imageUrl}
                isTrending={product.isTrending}
                storeCount={product._count?.storeProducts}
              />
            ))}
          </div>
        )}

        {!trendingLoading && trending?.items.length === 0 && (
          <EmptyState
            icon={TrendingUp}
            title="아직 트렌딩 상품이 없습니다"
            description="새로운 인기 상품이 등록되면 여기에 나타납니다"
          />
        )}
      </section>

      {/* Recent Reports */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold">최근 제보</h2>
        </div>

        {reportsLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {reports?.map((report) => (
              <div
                key={report.id}
                className={`flex items-center justify-between rounded-lg border p-3 border-l-4 ${
                  report.status === 'IN_STOCK'
                    ? 'border-l-emerald-400'
                    : report.status === 'SOLD_OUT'
                      ? 'border-l-red-400'
                      : 'border-l-neutral-300'
                }`}
              >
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
                  {formatTimeAgo(report.createdAt)}
                </time>
              </div>
            ))}
          </div>
        )}

        {!reportsLoading && reports?.length === 0 && (
          <EmptyState
            icon={Megaphone}
            title="아직 제보가 없습니다"
            description="인기 간식의 재고를 알려주세요!"
            action={{ label: '첫 번째 제보하기', href: '/report' }}
          />
        )}
      </section>
    </div>
  );
}

function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}
