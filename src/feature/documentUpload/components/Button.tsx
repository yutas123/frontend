import { Button, type ButtonProps } from '@mui/material';
import { useDocumentUploadDialog } from '../hooks/useDialog';

interface DocumentUploadButtonProps extends ButtonProps {
  propertyId: string | null;
}

export const DocumentUploadButton: React.FC<DocumentUploadButtonProps> = (props) => {
  const { openDialog } = useDocumentUploadDialog();
  const onClick = () => {
    if (!props.propertyId) {
      return;
    }
    openDialog(props.propertyId);
  };
  return <Button onClick={onClick} {...props}></Button>;
};
