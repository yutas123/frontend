'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useHead } from '@/modules/head';
/**
 * 不足書類一覧画面
 * URL: /properties/missing-documents/?property_id=xxxxx
 * 仕様: DOC-03-01
 */

export default function PropertiesMissingDocumentsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');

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
