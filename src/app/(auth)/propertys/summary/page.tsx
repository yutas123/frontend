'use client';

import { useSearchParams } from 'next/navigation';

/**
 * 物件詳細｜概要画面
 * URL: /propertys/summary/?property_id=xxxxx
 * 仕様: PRP-02-01
 */
export default function PropertySummaryPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  return (
    <div>
      <h1>物件詳細｜概要</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
