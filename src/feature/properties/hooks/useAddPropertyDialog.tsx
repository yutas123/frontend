import { createContext, type ReactNode, useContext, useState } from 'react';
import { AddPropertyDialog } from '@/feature/properties/components/AddProperty/Dialog';

interface AddPropertyDialogProviderProps {
  openDialog: () => void;
  closeDialog: () => void;
}

const AddPropertyDialogContext = createContext<AddPropertyDialogProviderProps | undefined>(undefined);

export const AddPropertyDialogProvider = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);

  const openDialog = () => setOpen(true);
  const closeDialog = () => setOpen(false);

  return (
    <AddPropertyDialogContext.Provider value={{ openDialog, closeDialog }}>
      {children}
      <AddPropertyDialog open={open} onClose={closeDialog} />
    </AddPropertyDialogContext.Provider>
  );
};

export const useAddPropertyDialog = () => {
  const context = useContext(AddPropertyDialogContext);
  if (!context) {
    throw new Error('useAddPropertyDialog must be used within a AddPropertyDialogProvider');
  }
  return context;
};
