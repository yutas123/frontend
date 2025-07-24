import type React from 'react';
import SidePeak from '@/shared/ui/SidePeak';

type DocumentInformationDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export const DocumentInformationDrawer: React.FC<DocumentInformationDrawerProps> = ({ open, onClose }) => {
  return <SidePeak title='書類情報' isOpen={open} onClose={onClose}></SidePeak>;
};
