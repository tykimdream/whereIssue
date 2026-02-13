import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';

interface Store {
  id: string;
  name: string;
  slug: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string | null;
  phone: string | null;
  imageUrl: string | null;
  createdAt: string;
  _count?: { storeProducts: number };
}

interface StoreProductDetail {
  id: string;
  status: string;
  lastReportedAt: string | null;
  product: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string | null;
    category: string | null;
  };
}

interface StoreDetail extends Store {
  storeProducts: StoreProductDetail[];
}

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function useStores(params?: {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ['stores', params],
    queryFn: () => apiFetch<PaginatedResponse<Store>>('/stores', { params }),
  });
}

export function useStore(slug: string) {
  return useQuery({
    queryKey: ['store', slug],
    queryFn: () => apiFetch<StoreDetail>(`/stores/${slug}`),
    enabled: !!slug,
  });
}

export function useNearbyStores(params: {
  lat: number;
  lng: number;
  radius?: number;
  productSlug?: string;
}) {
  return useQuery({
    queryKey: ['stores', 'nearby', params],
    queryFn: () =>
      apiFetch<{ items: Store[] }>('/stores/nearby', { params }),
    enabled: !!params.lat && !!params.lng,
  });
}
