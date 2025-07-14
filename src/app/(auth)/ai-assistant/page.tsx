'use client';

import { useHead } from '@/modules/head';
/**
 * AIアシスタント画面
 * URL: /ai-assistant/
 * 仕様: SRC-02-01
 */
export default function AIAssistantPage() {
  const { meta } = useHead({ title: 'AIアシスタント' });

  return (
    <div>
      <h1>{meta.title}</h1>
    </div>
  );
}
