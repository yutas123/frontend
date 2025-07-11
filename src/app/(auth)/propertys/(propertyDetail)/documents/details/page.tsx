'use client';

import { useSearchParams } from 'next/navigation';

/**
 * 書類詳細画面
 * URL: /propertys/documents/details/?property_id=xxxxx&document_id=xxxxx
 * 仕様: DOC-02-01
 */
export default function PropertyDocumentDetailsPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get('property_id');
  const documentId = searchParams.get('document_id');

  return (
    <div>
      <h1>書類詳細</h1>
      <p>物件ID: {propertyId}</p>
      <p>書類ID: {documentId}</p>
    </div>
  );
}
