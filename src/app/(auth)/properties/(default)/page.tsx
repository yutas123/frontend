'use client';

import { Container } from '@mui/material';
import { useState } from 'react';
import { PropertiesTable } from '@/feature/properties/components';
import { SideBar } from '@/feature/properties/components/Properties/SideBar';
import { useProperties } from '@/feature/properties/hooks';
import NarrowDownLayout from '@/shared/ui/NarrowDownLayout';

/**
 * 物件一覧画面
 * URL: /properties/
 * 仕様: PRP-01-01
 */
export default function PropertiessPage() {
  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);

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
      <Container>
        <PropertiesTable properties={searchResponse} isLoading={isLoading} />
      </Container>
    </NarrowDownLayout>
  );
}
