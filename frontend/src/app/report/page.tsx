'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useProducts } from '@/hooks/use-products';
import { useStores } from '@/hooks/use-stores';
import { useCreateReport } from '@/hooks/use-reports';
import { useDebounce } from '@/hooks/use-debounce';
import { cn } from '@/lib/utils';

const QUANTITY_OPTIONS = [
  { value: 'HIGH' as const, label: '많음', color: 'border-emerald-400 bg-emerald-50 text-emerald-700' },
  { value: 'LOW' as const, label: '적음', color: 'border-amber-400 bg-amber-50 text-amber-700' },
  { value: 'UNKNOWN' as const, label: '모름', color: 'border-neutral-300 bg-neutral-50 text-neutral-600' },
];

export default function ReportPage() {
  const router = useRouter();
  const [step, setStep] = useState<'store' | 'product' | 'status'>('store');

  const [storeSearch, setStoreSearch] = useState('');
  const debouncedStoreSearch = useDebounce(storeSearch);
  const { data: stores, isLoading: storesLoading } = useStores({
    search: debouncedStoreSearch || undefined,
    limit: 10,
  });

  const [productSearch, setProductSearch] = useState('');
  const debouncedProductSearch = useDebounce(productSearch);
  const { data: products, isLoading: productsLoading } = useProducts({
    search: debouncedProductSearch || undefined,
    limit: 10,
  });

  const [selectedStore, setSelectedStore] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [status, setStatus] = useState<'IN_STOCK' | 'SOLD_OUT' | null>(null);
  const [quantity, setQuantity] = useState<'LOW' | 'HIGH' | 'UNKNOWN'>('UNKNOWN');
  const [comment, setComment] = useState('');

  const { mutate, isPending } = useCreateReport();

  const handleSubmit = () => {
    if (!selectedStore || !selectedProduct || !status) return;

    mutate(
      {
        storeId: selectedStore.id,
        productId: selectedProduct.id,
        status,
        quantity: status === 'IN_STOCK' ? quantity : undefined,
        comment: comment || undefined,
      },
      {
        onSuccess: () => {
          router.push('/');
        },
      },
    );
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">재고 제보하기</h1>
      <p className="text-sm text-muted-foreground">
        매장과 상품을 선택하고 재고 상태를 알려주세요.
      </p>

      {/* Step 1: Select Store */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            1. 매장 선택
            {selectedStore && (
              <span className="ml-2 text-sm font-normal text-primary">
                {selectedStore.name}
              </span>
            )}
          </CardTitle>
        </CardHeader>
        {step === 'store' && (
          <CardContent className="space-y-3">
            <Input
              placeholder="매장명 또는 주소로 검색"
              value={storeSearch}
              onChange={(e) => setStoreSearch(e.target.value)}
            />
            {storesLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-10" />
                ))}
              </div>
            ) : (
              <div className="max-h-48 space-y-1 overflow-y-auto">
                {stores?.items.map((store) => (
                  <button
                    key={store.id}
                    onClick={() => {
                      setSelectedStore({ id: store.id, name: store.name });
                      setStep('product');
                    }}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                  >
                    <span className="font-medium">{store.name}</span>
                    <span className="ml-2 text-muted-foreground">
                      {store.address}
                    </span>
                  </button>
                ))}
                {stores?.items.length === 0 && storeSearch && (
                  <p className="py-2 text-center text-sm text-muted-foreground">
                    검색 결과가 없습니다.
                  </p>
                )}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Step 2: Select Product */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            2. 상품 선택
            {selectedProduct && (
              <span className="ml-2 text-sm font-normal text-primary">
                {selectedProduct.name}
              </span>
            )}
          </CardTitle>
        </CardHeader>
        {step === 'product' && selectedStore && (
          <CardContent className="space-y-3">
            <Input
              placeholder="상품명으로 검색"
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
            />
            {productsLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-10" />
                ))}
              </div>
            ) : (
              <div className="max-h-48 space-y-1 overflow-y-auto">
                {products?.items.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => {
                      setSelectedProduct({
                        id: product.id,
                        name: product.name,
                      });
                      setStep('status');
                    }}
                    className="w-full rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                  >
                    <span className="font-medium">{product.name}</span>
                    {product.category && (
                      <span className="ml-2 text-muted-foreground">
                        {product.category}
                      </span>
                    )}
                  </button>
                ))}
                {products?.items.length === 0 && productSearch && (
                  <p className="py-2 text-center text-sm text-muted-foreground">
                    검색 결과가 없습니다.
                  </p>
                )}
              </div>
            )}
          </CardContent>
        )}
      </Card>

      {/* Step 3: Status + Quantity + Submit */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">3. 재고 상태</CardTitle>
        </CardHeader>
        {step === 'status' && selectedStore && selectedProduct && (
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={status === 'IN_STOCK' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => setStatus('IN_STOCK')}
              >
                재고 있음
              </Button>
              <Button
                variant={status === 'SOLD_OUT' ? 'destructive' : 'outline'}
                className="flex-1"
                onClick={() => setStatus('SOLD_OUT')}
              >
                품절
              </Button>
            </div>

            {status === 'IN_STOCK' && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">물량은 어느 정도인가요?</p>
                <div className="flex gap-2">
                  {QUANTITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setQuantity(opt.value)}
                      className={cn(
                        'flex-1 rounded-lg border-2 px-3 py-2 text-sm font-medium transition-all',
                        quantity === opt.value ? opt.color : 'border-transparent bg-muted text-muted-foreground',
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Textarea
              placeholder="추가 정보 (선택)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={200}
              rows={2}
            />

            <Button
              className="w-full"
              disabled={!status || isPending}
              onClick={handleSubmit}
            >
              {isPending ? '제보 중...' : '제보하기'}
            </Button>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
