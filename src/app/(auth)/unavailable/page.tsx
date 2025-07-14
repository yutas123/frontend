'use client';

import { useHead } from '@/modules/head';
/**
 * ソーリーページ
 * URL: /unavailable/
 * 仕様: CMN-01-02
 */

export default function UnavailablePage() {
  const { meta } = useHead({ title: 'ソーリーページ' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
