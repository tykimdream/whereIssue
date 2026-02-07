import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { apiFetch } from '@/lib/api-client';

interface Report {
  id: string;
  status: string;
  quantity: string;
  comment: string | null;
  createdAt: string;
  product: {
    name: string;
    slug: string;
    imageUrl: string | null;
  };
  store: {
    name: string;
    slug: string;
    address: string;
  };
}

interface NewBadge {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
}

interface CreateReportResponse extends Report {
  newBadges: NewBadge[];
}

interface CreateReportInput {
  storeId: string;
  productId: string;
  status: 'IN_STOCK' | 'SOLD_OUT';
  quantity?: 'LOW' | 'HIGH' | 'UNKNOWN';
  comment?: string;
}

export function useRecentReports(limit?: number) {
  return useQuery({
    queryKey: ['reports', 'recent', limit],
    queryFn: () =>
      apiFetch<Report[]>('/reports/recent', {
        params: limit ? { limit } : undefined,
      }),
  });
}

export function useCreateReport() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateReportInput) =>
      apiFetch<CreateReportResponse>('/reports', {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    onSuccess: (data) => {
      toast.success('제보가 등록되었습니다!');

      // Show badge earned toasts
      if (data.newBadges?.length > 0) {
        data.newBadges.forEach((badge) => {
          setTimeout(() => {
            toast.success(`배지 획득: ${badge.name}`, {
              description: badge.description,
            });
          }, 500);
        });
      }

      queryClient.invalidateQueries({ queryKey: ['reports'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product'] });
      queryClient.invalidateQueries({ queryKey: ['stores'] });
      queryClient.invalidateQueries({ queryKey: ['store'] });
      queryClient.invalidateQueries({ queryKey: ['badges'] });
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}
