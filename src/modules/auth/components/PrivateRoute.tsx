'use client';

import { redirect } from 'next/navigation';
import type React from 'react';
import type { PropsWithChildren } from 'react';
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import Loading from '@/shared/ui/Loading';

/**
 * 認証用ルーティング
 * 配下のコンポーネントを認証領域とし、ログインしていない場合はログイン画面にリダイレクトさせる
 */
const PrivateRoute: React.FC<PropsWithChildren> = ({ children }) => {
  const isLogin = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  if (isLoading) return <Loading fullMode />;
  return isLogin ? children : redirect('/');
};

export default PrivateRoute;
