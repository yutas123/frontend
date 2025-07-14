'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useHead } from '@/modules/head';
/**
 * ユーザー詳細画面
 * URL: /user/details/?user_id=xxxxx
 * 仕様: USR-02-01
 */

export default function UserDetailsPage() {
  const searchParams = useSearchParams();
  const userId = searchParams.get('user_id');

  const { meta, updateHead } = useHead({ title: 'ユーザー詳細' });

  useEffect(() => {
    const title = userId ? `ユーザー${userId}｜ユーザー詳細` : 'ユーザー詳細';
    updateHead({ title });
  }, [userId, updateHead]);

  return (
    <div>
      <h1>{meta.title}</h1>
      <p>ユーザーID: {userId}</p>
    </div>
  );
}
