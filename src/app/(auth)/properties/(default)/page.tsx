'use client';

import { useEffect, useState } from 'react';
import { PropertiesTable } from '@/feature/properties/components';
import { SideBar } from '@/feature/properties/components/Properties/SideBar';
import { useProperties } from '@/feature/properties/hooks';
import { useSnackbar } from '@/modules/Snackbar/components';
import NarrowDownLayout from '@/shared/ui/NarrowDownLayout';

/**
 * 物件一覧画面
 * URL: /properties/
 * 仕様: PRP-01-01
 */
export default function PropertiessPage() {
  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);
  const { openSnackbar } = useSnackbar();

  useEffect(() => {
    openSnackbar('test', 'success');
  }, [openSnackbar]);

  const { data: searchResponse, isLoading, query, updateQuery } = useProperties();

  return (
    <NarrowDownLayout
      sidebar={
        <SideBar
          isOpen={open}
          onToggle={toggleDrawer}
          onSearch={updateQuery}
          isLoading={isLoading}
          currentQuery={query}
        />
      }
      isOpen={open}
    >
      <PropertiesTable properties={searchResponse} isLoading={isLoading} />
    </NarrowDownLayout>
  );
}
