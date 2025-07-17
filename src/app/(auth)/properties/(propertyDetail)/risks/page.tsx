'use client';

import { useEffect } from 'react';
import { usePropertyId } from '@/feature/properties';
import { useHead } from '@/modules/head';
/**
 * リスク一覧画面
 * URL: /properties/risks/?property_id=xxxxx
 * 仕様: DOC-04-01
 */

export default function PropertiesRisksPage() {
  // TODO: 一旦こちらで実装しているが、properties/hooks/usePropertyId.tsに移行する
  // const searchParams = useSearchParams();
  // const propertyId = searchParams.get('property_id');
  const { propertyId } = usePropertyId();

  const { meta, updateHead } = useHead({ title: 'リスク一覧' });

  useEffect(() => {
    const title = propertyId ? `物件${propertyId}｜リスク一覧` : 'リスク一覧';
    updateHead({ title });
  }, [propertyId, updateHead]);

  return (
    <div>
      <h1>{meta.title}</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
