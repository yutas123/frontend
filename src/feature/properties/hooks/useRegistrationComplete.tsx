import { createContext, type ReactNode, useContext, useState } from 'react';
import { RegistrationCompleteDialog } from '../components/RegistrationComplete/Dialog';

interface RegistrationCompleteProviderProps {
  openDialog: (propetyId: string) => void;
  closeDialog: () => void;
}

const RegistrationCompleteContext = createContext<RegistrationCompleteProviderProps | undefined>(undefined);

export const RegistrationCompleteProvider = ({ children }: { children: ReactNode }) => {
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
    <RegistrationCompleteContext.Provider value={{ openDialog, closeDialog }}>
      {children}
      <RegistrationCompleteDialog
        open={open}
        propertyId={propertyId}
        onClose={closeDialog}
      ></RegistrationCompleteDialog>
    </RegistrationCompleteContext.Provider>
  );
};

export const useRegistrationComplete = () => {
  const context = useContext(RegistrationCompleteContext);
  if (!context) {
    throw new Error('useRegistrationComplete must be used within a RegistrationCompleteProvider');
  }
  return context;
};
