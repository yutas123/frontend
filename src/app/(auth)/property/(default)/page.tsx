'use client';

import Link from 'next/link';
import { useHead } from '@/modules/head';

/**
 * 物件一覧画面
 * URL: /properties/
 * 仕様: PRP-01-01
 */
export default function PropertiessPage() {
  const { meta } = useHead({ title: '物件一覧' });
  return (
    <div>
      <h1>{meta.title}</h1>
      <Link href='/properties/summary/?property_id=1'>物件詳細</Link>
    </div>
  );
}
