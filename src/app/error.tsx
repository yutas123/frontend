'use client';

import ErrorPageComponent from '@/modules/Error/components/Page';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return <ErrorPageComponent errorCode={error.message} reset={reset} />;
}
