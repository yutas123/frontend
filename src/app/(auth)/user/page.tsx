'use client';

import { useHead } from '@/modules/head';

/**
 * ユーザー一覧画面
 * URL: /user/
 * 仕様: USR-01-01
 */
export default function UserPage() {
  const { meta } = useHead({ title: 'ユーザー一覧' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
