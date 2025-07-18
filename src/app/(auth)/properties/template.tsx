'use client';

import type React from 'react';
import { PropertyIdProvider } from '@/feature/properties';

const Template = ({ children }: { children: React.ReactNode }) => {
  return <PropertyIdProvider>{children}</PropertyIdProvider>;
};

export default Template;
