'use client';

import { Container } from '@mui/system';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SideBar } from '@/feature/documents/components/Sidebar';
import TableWrapper from '@/feature/documents/components/TableWrapper';
import { useProperties } from '@/feature/properties';
import { useHead } from '@/modules/head';
import NarrowDownLayout from '@/shared/ui/NarrowDownLayout';

/**
 * 書類一覧画面
 * URL: /properties/documents/?property_id=xxxxx
 * 仕様: DOC-01-01
 */

export default function PropertiesDocumentsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  const { meta, updateHead } = useHead({ title: '書類一覧' });

  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);

  //TODO: 一旦properties使用document hookに変更
  const { isLoading, refetch } = useProperties();

  useEffect(() => {
    const title = propertyId ? `物件${propertyId}｜書類一覧` : '書類一覧';
    updateHead({ title });
  }, [propertyId, updateHead]);

  return (
    <NarrowDownLayout
      sidebar={<SideBar isOpen={open} onToggle={toggleDrawer} onSearch={refetch} isLoading={isLoading} />}
      isOpen={open}
    >
      <Container>
        {/* TODO：削除？ */}
        <h1>{meta.title}</h1>
        <TableWrapper />
      </Container>
    </NarrowDownLayout>
  );
}
