import { Close } from '@mui/icons-material';
import { IconButton, Typography } from '@mui/material';
import { Search } from '@/shared/ui/Search';
import { Title } from '@/shared/ui/Title';

type PropertyDetailsProps = {};

const PropertyDetailsTitle: React.FC<PropertyDetailsProps> = (_props) => {
  const leftSlot = [<Typography variant='h6'>Page Title</Typography>];
  const centerSlot = [<Search />];
  const rightSlot = [
    <IconButton>
      <Close />
    </IconButton>,
  ];
  return (
    <Title
      leftSlot={leftSlot}
      centerSlot={centerSlot}
      rightSlot={rightSlot}
      sx={{ backgroundColor: (theme) => theme.palette.grey[500] }}
    />
  );
};

export default PropertyDetailsTitle;
