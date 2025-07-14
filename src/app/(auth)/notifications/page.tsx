'use client';

import { useHead } from '@/modules/head';
/**
 * 通知一覧画面
 * URL: /notification/
 * 仕様: NTF-01-01
 */
export default function NotificationPage() {
  const { meta } = useHead({ title: '通知一覧' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
