'use client';

import { Container } from '@mui/system';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SideBar } from '@/feature/documents/components/Sidebar';
import TableWrapper from '@/feature/documents/components/TableWrapper';
import { DocumentsProvider } from '@/feature/documents/hooks';
import { useHead } from '@/modules/head';
import NarrowDownLayout from '@/shared/ui/NarrowDownLayout';

/**
 * 書類一覧画面
 * URL: /properties/documents/?property_id=xxxxx
 * 仕様: DOC-01-01
 */

export default function PropertiesDocumentsPage() {
  const searchParams = useSearchParams();
  //仮：propertyId
  const propertyId = searchParams.get('property_id') || '1';

  const { meta, updateHead } = useHead({ title: '書類一覧' });

  const [open, setOpen] = useState(false);
  const toggleDrawer = () => setOpen(!open);

  useEffect(() => {
    const title = propertyId ? `物件${propertyId}｜書類一覧` : '書類一覧';
    updateHead({ title });
  }, [propertyId, updateHead]);

  return (
    <DocumentsProvider>
      <NarrowDownLayout
        sidebar={<SideBar isOpen={open} onToggle={toggleDrawer} propertyId={propertyId} />}
        isOpen={open}
      >
        {/* TODO : 解析中、親の共通レイアウト調整 */}
        {/* <ProcessingBanner /> */}
        <Container>
          {/* TODO：削除？ */}
          <h1>{meta.title}</h1>
          <TableWrapper propertyId={propertyId} />
        </Container>
        /{' '}
      </NarrowDownLayout>
    </DocumentsProvider>
  );
}
