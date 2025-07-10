'use client';

import { useSearchParams } from 'next/navigation';

/**
 * 不足書類一覧画面
 * URL: /propertys/missing-documents/?property_id=xxxxx
 * 仕様: DOC-03-01
 */
export default function PropertyMissingDocumentsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  return (
    <div>
      <h1>不足書類一覧</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
