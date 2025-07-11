'use client';

import { useSearchParams } from 'next/navigation';

/**
 * ユーザー詳細画面
 * URL: /user/details/?user_id=xxxxx
 * 仕様: USR-02-01
 */
export default function UserDetailsPage() {
  const searchParams = useSearchParams();
  const userId = searchParams.get('user_id');

  return (
    <div>
      <h1>ユーザー詳細</h1>
      <p>ユーザーID: {userId}</p>
    </div>
  );
}
