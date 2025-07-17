'use client';

import { createContext, type ReactNode, useContext, useState } from 'react';
import { DocumentUploadDialog } from '../components/Dialog';

interface DocumentUploadDialogProviderProps {
  openDialog: (propertyId: string) => void;
  closeDialog: () => void;
}

const DocumentUploadDialogContext = createContext<DocumentUploadDialogProviderProps | undefined>(undefined);

export const DocumentUploadDialogProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [propertyId, setPropertyId] = useState<string>('');

  const openDialog = (newPropertyId: string) => {
    setOpen(true);
    setPropertyId(newPropertyId);
  };
  const closeDialog = () => {
    setOpen(false);
  };

  return (
    <DocumentUploadDialogContext.Provider value={{ openDialog, closeDialog }}>
      {children}
      <DocumentUploadDialog onClose={closeDialog} open={open} propertyId={propertyId} />
    </DocumentUploadDialogContext.Provider>
  );
};

export const useDocumentUploadDialog = () => {
  const context = useContext(DocumentUploadDialogContext);
  if (!context) {
    throw new Error('useDocumentUploadDialog must be used within a DocumentUploadDialogProvider');
  }
  return context;
};
