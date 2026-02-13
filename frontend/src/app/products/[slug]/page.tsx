'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Store } from 'lucide-react';
import { NaverMapLink } from '@/components/naver-map-link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { StockBadge } from '@/components/stock-badge';
import { ReportForm } from '@/components/report-form';
import { EmptyState } from '@/components/empty-state';
import { useProduct } from '@/hooks/use-products';
import type { StockStatus } from '@/lib/constants';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: product, isLoading } = useProduct(slug);
  const [reportTarget, setReportTarget] = useState<{
    storeId: string;
    storeName: string;
  } | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">상품을 찾을 수 없습니다.</p>
        <Button variant="ghost" className="mt-4" asChild>
          <Link href="/products">목록으로 돌아가기</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" size="sm" className="mb-2" asChild>
          <Link href="/products">
            <ArrowLeft className="mr-1 h-4 w-4" />
            목록
          </Link>
        </Button>

        <div className="flex items-start gap-3">
          <div>
            <h1 className="text-2xl font-bold">{product.name}</h1>
            {product.category && (
              <Badge variant="outline" className="mt-1">
                {product.category}
              </Badge>
            )}
          </div>
          {product.isTrending && <Badge variant="secondary">HOT</Badge>}
        </div>

        {product.description && (
          <p className="mt-2 text-muted-foreground">{product.description}</p>
        )}
      </div>

      <Separator />

      {/* Store Availability */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">
          이 상품을 파는 곳 ({product.storeProducts.length})
        </h2>

        {product.storeProducts.length === 0 ? (
          <EmptyState
            icon={Store}
            title="아직 등록된 매장이 없습니다"
            description="이 상품을 발견하면 제보해주세요!"
            action={{ label: '제보하기', href: '/report' }}
          />
        ) : (
          <div className="space-y-2">
            {product.storeProducts.map((sp) => (
              <Card key={sp.id}>
                <CardContent className="flex items-center justify-between p-4">
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/stores/${sp.store.slug}`}
                      className="font-medium hover:underline"
                    >
                      {sp.store.name}
                    </Link>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">{sp.store.address}</span>
                      <NaverMapLink
                        storeName={sp.store.name}
                        address={sp.store.address}
                        variant="icon"
                      />
                    </div>
                    {sp.lastReportedAt && (
                      <span className="text-xs text-muted-foreground">
                        최근 제보:{' '}
                        {new Date(sp.lastReportedAt).toLocaleDateString(
                          'ko-KR',
                        )}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <StockBadge status={sp.status as StockStatus} />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setReportTarget({
                          storeId: sp.store.id,
                          storeName: sp.store.name,
                        })
                      }
                    >
                      제보
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Inline Report Form */}
      {reportTarget && (
        <ReportForm
          storeId={reportTarget.storeId}
          storeName={reportTarget.storeName}
          productId={product.id}
          productName={product.name}
          onSuccess={() => setReportTarget(null)}
        />
      )}
    </div>
  );
}
