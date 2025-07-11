import type * as React from 'react';
import PrivateRoute from '@/modules/auth/components/PrivateRoute';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <PrivateRoute>{children}</PrivateRoute>;
}
