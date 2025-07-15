'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TenantState } from '@/modules/tenant/types/auth';

const useTenantStore = create<TenantState>()(
  persist(
    (set, _get) => ({
      tenantId: '',
      setTenantId: (tenantId) => set({ tenantId }),
    }),
    {
      name: 'tenant',
    }
  )
);

export default useTenantStore;
