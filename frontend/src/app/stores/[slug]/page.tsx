'use client';

import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Phone, Package } from 'lucide-react';
import { StoreMap } from '@/components/store-map';
import { NaverMapLink } from '@/components/naver-map-link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { StockBadge } from '@/components/stock-badge';
import { EmptyState } from '@/components/empty-state';
import { useStore } from '@/hooks/use-stores';
import type { StockStatus } from '@/lib/constants';

export default function StoreDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: store, isLoading } = useStore(slug);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">매장을 찾을 수 없습니다.</p>
        <Button variant="ghost" className="mt-4" asChild>
          <Link href="/stores">목록으로 돌아가기</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" size="sm" className="mb-2" asChild>
          <Link href="/stores">
            <ArrowLeft className="mr-1 h-4 w-4" />
            목록
          </Link>
        </Button>

        <div className="flex items-start gap-3">
          <h1 className="text-2xl font-bold">{store.name}</h1>
          {store.category && (
            <Badge variant="outline">{store.category}</Badge>
          )}
        </div>

        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{store.address}</span>
          </div>
          {store.phone && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>{store.phone}</span>
            </div>
          )}
        </div>

        {store.latitude && store.longitude && (
          <div className="mt-4 space-y-2">
            <StoreMap
              latitude={store.latitude}
              longitude={store.longitude}
              storeName={store.name}
            />
            <NaverMapLink
              storeName={store.name}
              address={store.address}
            />
          </div>
        )}
      </div>

      <Separator />

      {/* Product List */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          보유 상품 ({store.storeProducts.length})
        </h2>

        {store.storeProducts.length === 0 ? (
          <EmptyState
            icon={Package}
            title="등록된 상품이 없습니다"
            description="이 매장에서 상품을 발견하면 제보해주세요!"
          />
        ) : (
          <div className="space-y-2">
            {store.storeProducts.map((sp) => (
              <Card key={sp.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${sp.product.slug}`}
                      className="font-medium hover:underline"
                    >
                      {sp.product.name}
                    </Link>
                    {sp.product.category && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        {sp.product.category}
                      </span>
                    )}
                    {sp.lastReportedAt && (
                      <p className="text-xs text-muted-foreground">
                        최근 제보:{' '}
                        {new Date(sp.lastReportedAt).toLocaleDateString(
                          'ko-KR',
                        )}
                      </p>
                    )}
                  </div>
                  <StockBadge status={sp.status as StockStatus} />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <div className="pt-2">
        <Button asChild>
          <Link href={`/report?storeSlug=${store.slug}`}>
            이 매장 재고 제보하기
          </Link>
        </Button>
      </div>
    </div>
  );
}
