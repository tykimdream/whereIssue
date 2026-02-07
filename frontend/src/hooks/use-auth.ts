'use client';

import { useSession } from 'next-auth/react';

export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user ?? null,
    backendToken: (session as any)?.backendToken as string | undefined,
    nickname: (session as any)?.nickname as string | undefined,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
  };
}
