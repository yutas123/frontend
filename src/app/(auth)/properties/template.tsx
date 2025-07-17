'use client';

import type React from 'react';
import { DocumentUploadDialogProvider } from '@/feature/documentUpload/hooks/useDialog';
import { PropertyIdProvider } from '@/feature/properties';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <PropertyIdProvider>
      <DocumentUploadDialogProvider>{children}</DocumentUploadDialogProvider>
    </PropertyIdProvider>
  );
};

export default Template;
