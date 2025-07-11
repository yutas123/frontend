'use client';

import Link from 'next/link';

/**
 * 物件一覧画面
 * URL: /propertys/
 * 仕様: PRP-01-01
 */
export default function PropertysPage() {
  return (
    <div>
      <h1>物件一覧</h1>
      <Link href='/propertys/details/?property_id=1'>物件詳細</Link>
    </div>
  );
}
