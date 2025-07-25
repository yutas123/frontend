import { Button, type ButtonProps } from '@mui/material';
import { useDocumentUploadDialog } from '../hooks/useDialog';

interface DocumentUploadButtonProps extends ButtonProps {
  propertyId: string | null;
}

export const DocumentUploadButton: React.FC<DocumentUploadButtonProps> = ({ propertyId, ...buttonProps }) => {
  const { openDialog } = useDocumentUploadDialog();
  const onClick = () => {
    if (!propertyId) {
      return;
    }
    openDialog(propertyId);
  };
  return <Button onClick={onClick} {...buttonProps}></Button>;
};
