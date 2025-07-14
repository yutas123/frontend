'use client';

import { useHead } from '@/modules/head';
/**
 * メンテナンス画面
 * URL: /mentainance/
 * 仕様: CMN-01-01
 */
export default function MentainancePage() {
  const { meta } = useHead({ title: 'メンテナンス' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
