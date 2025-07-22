'use client';

import { useEffect } from 'react';
import { usePropertyId } from '@/feature/properties';
import { useHead } from '@/modules/head';
/**
 * 不足書類一覧画面
 * URL: /properties/missing-documents/?property_id=xxxxx
 * 仕様: DOC-03-01
 */

export default function PropertiesMissingDocumentsPage() {
  // TODO: 一旦こちらで実装しているが、properties/hooks/usePropertyId.tsに移行する
  // const searchParams = useSearchParams();
  // const propertyId = searchParams.get('property_id');
  const { propertyId } = usePropertyId();

  const { meta, updateHead } = useHead({ title: '不足書類一覧' });

  useEffect(() => {
    const title = propertyId ? `物件${propertyId}｜不足書類一覧` : '不足書類一覧';
    updateHead({ title });
  }, [propertyId, updateHead]);

  return (
    <div>
      <h1>{meta.title}</h1>
      <p>物件ID: {propertyId}</p>
    </div>
  );
}
