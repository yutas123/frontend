import type React from 'react';
import SidePeak from '@/shared/ui/SidePeak';

type DocumentsDetailsInformationDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export const DocumentsDetailsInformationDrawer: React.FC<DocumentsDetailsInformationDrawerProps> = ({
  open,
  onClose,
}) => {
  return <SidePeak title='書類情報' isOpen={open} onClose={onClose}></SidePeak>;
};
