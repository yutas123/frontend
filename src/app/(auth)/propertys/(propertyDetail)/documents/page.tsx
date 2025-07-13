'use client';

import { useSearchParams } from 'next/navigation';
import TableWrapper from '@/feature/documents/components/TableWrapper';

/**
 * 書類一覧画面
 * URL: /propertys/documents/?property_id=xxxxx
 * 仕様: DOC-01-01
 */
export default function PropertyDocumentsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  return (
    <div>
      <h1>書類一覧</h1>
      <p>物件ID: {propertyId}</p>
      <TableWrapper />
    </div>
  );
}
