import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  category: string | null;
  isTrending: boolean;
  createdAt: string;
  _count?: { storeProducts: number };
}

interface StoreProduct {
  id: string;
  status: string;
  lastReportedAt: string | null;
  store: {
    id: string;
    name: string;
    slug: string;
    address: string;
    category: string | null;
    latitude: number;
    longitude: number;
  };
}

interface ProductDetail extends Product {
  storeProducts: StoreProduct[];
}

interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export function useProducts(params?: {
  search?: string;
  category?: string;
  trending?: boolean;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () =>
      apiFetch<PaginatedResponse<Product>>('/products', { params }),
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => apiFetch<ProductDetail>(`/products/${slug}`),
    enabled: !!slug,
  });
}
