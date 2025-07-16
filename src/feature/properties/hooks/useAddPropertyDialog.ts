import { useState } from 'react';

interface FormData {
  propertyName: string;
  personInCharge: string;
  informationSourceRoute: string;
}

export const useAddPropertyDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  const handleConfirm = (data: FormData) => {
    // TODO: Implement API call to create property
    console.log('Creating property with data:', data);
    close();
  };

  return {
    isOpen,
    open,
    close,
    handleConfirm,
  };
};
