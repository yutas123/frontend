'use client';

import { useSearchParams } from 'next/navigation';

/**
 * リスク一覧画面
 * URL: /propertys/risks/?property_id=xxxxx
 * 仕様: DOC-04-01
 */
export default function PropertyRisksPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  return (
    <div>
      <h1>リスク一覧</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
