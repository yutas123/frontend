'use client';

import { useSearchParams } from 'next/navigation';

/**
 * 物件詳細｜詳細画面
 * useSearchParamsをSuspenseでラップして使用
 */
export default function PropertyDetailsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  return (
    <div>
      <h1>物件詳細｜詳細</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
