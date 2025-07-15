'use client';

import type React from 'react';
import { useEffect } from 'react';
import { useAuthStore } from '@/modules/auth/stores';
import { Navbar } from '@/modules/Navbar';
import useTenant from '@/modules/tenant/hooks/useTenant';
import Layout from '@/shared/ui/Layout';

const RootTemplate = ({ children }: { children: React.ReactNode }) => {
  const authStore = useAuthStore();

  /**
   * アプリケーション内の初期化処理
   */
  useTenant();
  useEffect(() => {
    authStore.initialize();
  }, [authStore.initialize]);

  return <Layout navbar={<Navbar />}>{children}</Layout>;
};

export default RootTemplate;
