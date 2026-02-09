'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCreateReport } from '@/hooks/use-reports';
import { cn } from '@/lib/utils';

interface ReportFormProps {
  storeId: string;
  storeName: string;
  productId: string;
  productName: string;
  onSuccess?: () => void;
}

const QUANTITY_OPTIONS = [
  { value: 'HIGH' as const, label: '많음', color: 'border-emerald-400 bg-emerald-50 text-emerald-700' },
  { value: 'LOW' as const, label: '적음', color: 'border-amber-400 bg-amber-50 text-amber-700' },
  { value: 'UNKNOWN' as const, label: '모름', color: 'border-neutral-300 bg-neutral-50 text-neutral-600' },
];

export function ReportForm({
  storeId,
  storeName,
  productId,
  productName,
  onSuccess,
}: ReportFormProps) {
  const [status, setStatus] = useState<'IN_STOCK' | 'SOLD_OUT' | null>(null);
  const [quantity, setQuantity] = useState<'LOW' | 'HIGH' | 'UNKNOWN'>('UNKNOWN');
  const [comment, setComment] = useState('');
  const { mutate, isPending } = useCreateReport();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!status) return;

    mutate(
      {
        storeId,
        productId,
        status,
        quantity: status === 'IN_STOCK' ? quantity : undefined,
        comment: comment || undefined,
      },
      {
        onSuccess: () => {
          setStatus(null);
          setQuantity('UNKNOWN');
          setComment('');
          onSuccess?.();
        },
      },
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">재고 제보하기</CardTitle>
        <p className="text-sm text-muted-foreground">
          <span className="font-medium">{storeName}</span>의{' '}
          <span className="font-medium">{productName}</span>
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            <Button
              type="button"
              variant={status === 'IN_STOCK' ? 'default' : 'outline'}
              className="flex-1"
              onClick={() => setStatus('IN_STOCK')}
            >
              재고 있음
            </Button>
            <Button
              type="button"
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
            placeholder="추가 정보가 있다면 입력해주세요 (선택)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={200}
            rows={2}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={!status || isPending}
          >
            {isPending ? '제보 중...' : '제보하기'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
