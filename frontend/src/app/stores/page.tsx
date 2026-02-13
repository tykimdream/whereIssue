'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { StoreCard } from '@/components/store-card';
import { SearchBar } from '@/components/search-bar';
import { EmptyState } from '@/components/empty-state';
import { useStores } from '@/hooks/use-stores';
import { useDebounce } from '@/hooks/use-debounce';

export default function StoresPage() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useStores({
    search: debouncedSearch || undefined,
    page,
    limit: 20,
  });

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">매장 검색</h1>

      <SearchBar
        value={search}
        onChange={(v) => {
          setSearch(v);
          setPage(1);
        }}
        placeholder="매장명 또는 주소를 검색하세요"
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-28 rounded-lg" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data?.items.map((store) => (
              <StoreCard
                key={store.id}
                name={store.name}
                slug={store.slug}
                address={store.address}
                category={store.category}
                productCount={store._count?.storeProducts}
                latitude={store.latitude}
                longitude={store.longitude}
              />
            ))}
          </div>

          {data?.items.length === 0 && (
            <EmptyState
              icon={MapPin}
              title="검색 결과가 없습니다"
              description="매장명이나 주소로 검색해보세요"
            />
          )}

          {data && data.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="rounded border px-3 py-1 text-sm disabled:opacity-50"
              >
                이전
              </button>
              <span className="text-sm text-muted-foreground">
                {page} / {data.totalPages}
              </span>
              <button
                onClick={() =>
                  setPage((p) => Math.min(data.totalPages, p + 1))
                }
                disabled={page === data.totalPages}
                className="rounded border px-3 py-1 text-sm disabled:opacity-50"
              >
                다음
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
