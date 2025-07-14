'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useHead } from '@/modules/head';
/**
 * 物件詳細｜概要画面
 * URL: /properties/summary/?property_id=xxxxx
 * 仕様: PRP-02-01
 */

export default function PropertiesSummaryPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

  const { meta, updateHead } = useHead({ title: '物件詳細｜概要' });

  useEffect(() => {
    const title = propertyId ? `物件${propertyId}｜物件詳細｜概要` : '物件詳細｜概要';
    updateHead({ title });
  }, [propertyId, updateHead]);

  return (
    <div>
      <h1>{meta.title}</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
