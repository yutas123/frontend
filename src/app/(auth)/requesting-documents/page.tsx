'use client';

import { useHead } from '@/modules/head';
/**
 * 必要書類一覧画面
 * URL: /requesting-documents/
 * 仕様: REQ-01-01
 */

export default function RequestingDocumentsPage() {
  const { meta } = useHead({ title: '必要書類一覧' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
