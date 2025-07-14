'use client';

import { useHead } from '@/modules/head';
/**
 * テナント詳細画面
 * URL: /tenant
 * 仕様: TNT-01-01
 */

export default function TenantPage() {
  const { meta } = useHead({ title: 'テナント詳細' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
