'use client';

import { Button, Container } from '@mui/material';
import { useState } from 'react';
import { AddPropertyDialog, PropertiesTable } from '@/feature/properties/components';
import { SideBar } from '@/feature/properties/components/Properties/SideBar';
import { useAddPropertyDialog, useProperties } from '@/feature/properties/hooks';
import NarrowDownLayout from '@/shared/ui/NarrowDownLayout';

/**
 * 物件一覧画面
 * URL: /properties/
 * 仕様: PRP-01-01
 */
export default function PropertiessPage() {
  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);
  const { data: searchResponse, isLoading, refetch } = useProperties();
  const { isOpen, open: openDialog, close, handleConfirm } = useAddPropertyDialog();

  return (
    <NarrowDownLayout
      sidebar={<SideBar isOpen={open} onToggle={toggleDrawer} onSearch={refetch} isLoading={isLoading} />}
      isOpen={open}
    >
      <Container>
        <Button variant='contained' onClick={openDialog} sx={{ mb: 2 }}>
          新規物件登録（仮置き）
        </Button>
        <PropertiesTable properties={searchResponse} isLoading={isLoading} />
      </Container>
      <AddPropertyDialog open={isOpen} onClose={close} onConfirm={handleConfirm} />
    </NarrowDownLayout>
  );
}
