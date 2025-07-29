'use client';

import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import type React from 'react';
import { useEffect } from 'react';
import { useAuthStore } from '@/modules/auth/stores';

const RootTemplate = ({ children }: { children: React.ReactNode }) => {
  const authStore = useAuthStore();

  /**
   * アプリケーション内の初期化処理
   */
  useEffect(() => {
    authStore.initialize();
  }, [authStore.initialize]);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='ja'>
      {children}
    </LocalizationProvider>
  );
};

export default RootTemplate;
