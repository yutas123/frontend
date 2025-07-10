'use client';

import { Business, Person, Search } from '@mui/icons-material';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { useEffect, useMemo } from 'react';
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import Layout from '@/shared/ui/Layout';
import { Navbar, type NavbarItem } from '@/shared/ui/Navbar/';

const RootTemplate = ({ children }: { children: React.ReactNode }) => {
  const authStore = useAuthStore();
  const pathname = usePathname();
  const navbarItem: NavbarItem[] = useMemo(() => {
    return [
      {
        title: '横断検索',
        icon: <Search fontSize='small' />,
        active: pathname === '/search',
        link: '/search',
      },
      {
        title: '物件一覧',
        icon: <Business fontSize='small' />,
        active: pathname === '/property',
        link: '/property',
      },
      {
        title: 'テナント一覧',
        icon: <Person fontSize='small' />,
        active: pathname === '/lease',
        link: '/lease',
      },
    ];
  }, [pathname]);

  /**
   * アプリケーション内の初期化処理
   */
  useEffect(() => {
    authStore.initialize();
  }, [authStore.initialize]);

  return <Layout navbar={<Navbar navbarItem={navbarItem} />}>{children}</Layout>;
};

export default RootTemplate;
