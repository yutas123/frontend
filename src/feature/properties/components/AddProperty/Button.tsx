import { Button } from '@mui/material';
import { useAddPropertyDialog } from '@/feature/properties/hooks/useAddPropertyDialog';

const AddPropertyButton = () => {
  const { openDialog } = useAddPropertyDialog();
  return (
    <Button variant='contained' onClick={openDialog}>
      書類アップロード
    </Button>
  );
};

export default AddPropertyButton;
