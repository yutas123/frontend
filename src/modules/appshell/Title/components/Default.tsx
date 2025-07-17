import { MoreHoriz, Share } from '@mui/icons-material';
import { Box, Button, IconButton, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { Search } from '@/shared/ui/Search';
import { Title } from '@/shared/ui/Title';

type DefaultTitleProps = {
  title?: string;
  onShareClick?: () => void;
};

const DefaultTitle: React.FC<DefaultTitleProps> = (props) => {
  const router = useRouter();

  const handleSearch = (value: string) => {
    router.push(`/properties/search?q=${value}`);
  };

  const leftSlot = [
    <Typography key='left-1' variant='body_md_bold'>
      {props.title ?? ''}
    </Typography>,
  ];
  const centerSlot = [
    <Box key='center-1' sx={{ width: '100%', maxWidth: 400 }}>
      <Search
        key='center-1'
        sx={{ width: '100%' }}
        placeholder='入力してください'
        color='white'
        onSearch={handleSearch}
      />
    </Box>,
  ];
  const rightSlot = [
    <Box key='right-1' sx={{ display: 'flex', minWidth: 85 }}>
      <Button variant='contained' startIcon={<Share />} onClick={props.onShareClick}>
        共有
      </Button>
    </Box>,
    <Box key='right-2' sx={{ display: 'flex', minWidth: 60 }}>
      <IconButton>
        <MoreHoriz />
      </IconButton>
    </Box>,
  ];
  return <Title leftSlot={leftSlot} centerSlot={centerSlot} rightSlot={rightSlot} />;
};

export default DefaultTitle;
