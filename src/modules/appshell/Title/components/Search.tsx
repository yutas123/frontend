import { Close, Search } from '@mui/icons-material';
import { IconButton, Typography } from '@mui/material';
import { Title } from '@/shared/ui/Title';

type SearchTitleProps = {};

const SearchTItle: React.FC<SearchTitleProps> = (_props) => {
  const leftSlot = [
    <Typography variant='h6' key='title'>
      Page Title
    </Typography>,
  ];
  const centerSlot = [<Search key='search' />];
  const rightSlot = [
    <IconButton key='close'>
      <Close />
    </IconButton>,
  ];
  return (
    <Title
      leftSlot={leftSlot}
      centerSlot={centerSlot}
      rightSlot={rightSlot}
      sx={{ backgroundColor: (theme) => theme.palette.blueGrey['500'] }}
    />
  );
};

export default SearchTItle;
