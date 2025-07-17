'use client';

import type React from 'react';
import { DocumentUploadDialogProvider } from '@/feature/documentUpload/hooks/useDialog';

const Template = ({ children }: { children: React.ReactNode }) => {
  return <DocumentUploadDialogProvider>{children}</DocumentUploadDialogProvider>;
};

export default Template;
