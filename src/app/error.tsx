'use client';

import ErrorComponent from '@/modules/common/Error/';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return <ErrorComponent errorCode={error.message} reset={reset} />;
}
