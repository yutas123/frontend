'use client';

import { Stack } from '@mui/system';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';
import TabButton from '@/shared/ui/TabButton';
import type { TabItem } from '../types';

const Header = () => {
  const { propertyId } = usePropertyId();
  const router = useRouter();
  const pathname = usePathname();
  const tabs: TabItem[] = useMemo(() => {
    return [
      {
        children: '概要',
        url: '/properties/summary',
        isSelected: pathname.startsWith('/properties/summary'),
      },
      {
        children: '詳細',
        url: '/properties/details/land/',
        isSelected: pathname.startsWith('/properties/details'),
      },
      {
        children: '書類一覧',
        url: '/properties/documents',
        isSelected: pathname.startsWith('/properties/documents'),
      },
      {
        children: 'リスク一覧',
        caption: '（n件）',
        url: '/properties/risks',
        isError: true,
        isSelected: pathname.startsWith('/properties/risks'),
      },
      {
        children: '不足書類',
        url: '/properties/missing-documents',
        isError: true,
        isSelected: pathname.startsWith('/properties/missing-documents'),
      },
    ];
  }, [pathname]);

  return (
    <Stack
      direction='row'
      spacing={1}
      sx={{
        p: 2,
      }}
    >
      {tabs.map((tab) => (
        <TabButton
          key={tab.url}
          onClick={() => {
            if (propertyId) {
              const url = `${tab.url}?property_id=${propertyId}`;
              router.push(url);
            } else {
              router.push('/properties');
            }
          }}
          caption={tab.caption}
          isError={tab.isError}
          isSelected={tab.isSelected}
        >
          {tab.children}
        </TabButton>
      ))}
    </Stack>
  );
};

export default Header;
