'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { usePropertyId } from '@/feature/properties';
import { useHead } from '@/modules/head';
/**
 * 書類詳細画面
 * URL: /properties/documents/details/?property_id=xxxxx&document_id=xxxxx
 * 仕様: DOC-02-01
 */

export default function PropertiesDocumentDetailsPage() {
  const searchParams = useSearchParams();
  // TODO: 一旦こちらで実装しているが、properties/hooks/usePropertyId.tsに移行する
  // const propertyId = searchParams.get('property_id');
  const { propertyId } = usePropertyId();

  const documentId = searchParams.get('document_id');

  const { meta, updateHead } = useHead({ title: '書類詳細' });

  useEffect(() => {
    const title = documentId ? `書類${documentId}｜書類詳細` : '書類詳細';
    updateHead({ title });
  }, [documentId, updateHead]);

  return (
    <div>
      <h1>{meta.title}</h1>
      <p>物件ID: {propertyId ? propertyId : ''}</p>
      <p>書類ID: {documentId}</p>
    </div>
  );
}
