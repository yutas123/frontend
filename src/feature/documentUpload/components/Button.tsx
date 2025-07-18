import { Button, type ButtonProps } from '@mui/material';
import { usePropertyId } from '@/feature/properties';
import { useDocumentUploadDialog } from '../hooks/useDialog';

interface DocumentUploadButtonProps extends ButtonProps {}

export const DocumentUploadButton: React.FC<DocumentUploadButtonProps> = (props) => {
  const { propertyId } = usePropertyId();
  const { openDialog } = useDocumentUploadDialog();
  const onClick = () => {
    if (!propertyId) {
      return;
    }
    openDialog(propertyId);
  };
  return <Button onClick={onClick} {...props}></Button>;
};
