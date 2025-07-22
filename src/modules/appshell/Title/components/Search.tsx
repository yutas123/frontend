import { Close } from '@mui/icons-material';
import { Box, IconButton, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { Search } from '@/shared/ui/Search';
import { Title } from '@/shared/ui/Title';

type SearchTitleProps = {};

const SearchTItle: React.FC<SearchTitleProps> = (_props) => {
  const router = useRouter();

  const handleSearch = (value: string) => {
    router.push(`/properties/search?q=${value}`);
  };

  const leftSlot = [
    <Typography key='left-1' variant='body_md_bold'>
      Page Title
    </Typography>,
  ];
  const centerSlot = [
    <Box key='center-1' sx={{ width: '100%', maxWidth: 400 }}>
      <Search
        key='center-1'
        sx={{ width: '100%' }}
        defaultValue='東京都新宿区　映画館'
        placeholder='入力してください'
        color='white'
        onSearch={handleSearch}
      />
    </Box>,
  ];
  const rightSlot = [
    <Box key='right-2' sx={{ display: 'flex', minWidth: 60 }}>
      <IconButton
        color='inherit'
        onClick={() => {
          router.back();
        }}
      >
        <Close />
      </IconButton>
    </Box>,
  ];
  return (
    <Title
      leftSlot={leftSlot}
      centerSlot={centerSlot}
      rightSlot={rightSlot}
      sx={{
        backgroundColor: (theme) => theme.palette.blueGrey['500'],
        color: (theme) => theme.palette.common.white,
      }}
      component='nav'
    />
  );
};

export default SearchTItle;
