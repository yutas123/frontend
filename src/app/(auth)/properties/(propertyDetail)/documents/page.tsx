'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import TableWrapper from '@/feature/documents/components/TableWrapper';
import { useHead } from '@/modules/head';
/**
 * 書類一覧画面
 * URL: /properties/documents/?property_id=xxxxx
 * 仕様: DOC-01-01
 */

export default function PropertiesDocumentsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  const { meta, updateHead } = useHead({ title: '書類一覧' });

  useEffect(() => {
    const title = propertyId ? `物件${propertyId}｜書類一覧` : '書類一覧';
    updateHead({ title });
  }, [propertyId, updateHead]);

  return (
    <div>
      <h1>{meta.title}</h1>
      <p>物件ID: {propertyId}</p>
      <TableWrapper />
    </div>
  );
}
