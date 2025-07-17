import { Box, Button, Checkbox, Chip, FormControlLabel, FormGroup, Stack, TextField, Typography } from '@mui/material';
import NarrowDownDrawer from '@/shared/ui/NarrowDownDrawer';

interface SideBarProps {
  isOpen: boolean;
  onToggle: () => void;
  onSearch: () => void;
  isLoading: boolean;
}

export const SideBar = ({ isOpen, onToggle, onSearch, isLoading }: SideBarProps) => {
  const handleSearch = () => {
    onSearch();
    //絞り込み押した後、クローズ
    onToggle();
  };

  const updateBydummy = ['田中太郎', '高橋美咲', '山田一郎', '佐藤花子'];

  return (
    <NarrowDownDrawer
      title='絞り込み検索'
      items={[
        {
          label: '登録日時',
          children: (
            <Stack direction='row' spacing={2} sx={{ color: 'common.white' }}>
              {/* TODO: 日付ピッカーを使用する */}
              <TextField placeholder='YYYY/M/D' variant='outlined' size='small' fullWidth />
              <Typography>〜</Typography>
              <TextField placeholder='YYYY/M/D' variant='outlined' size='small' fullWidth />
            </Stack>
          ),
        },
        {
          label: '更新日時',
          children: (
            <Stack direction='row' spacing={2} sx={{ color: 'common.white' }}>
              {/* TODO: 日付ピッカーを使用する */}
              <TextField placeholder='YYYY/M/D' variant='outlined' size='small' fullWidth />
              <Typography>〜</Typography>
              <TextField placeholder='YYYY/M/D' variant='outlined' size='small' fullWidth />
            </Stack>
          ),
        },
        {
          label: '更新者',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              {updateBydummy.map((item) => (
                <FormControlLabel control={<Checkbox />} label={item} />
              ))}
            </FormGroup>
          ),
        },

        {
          label: 'その他の項目',
          children: (
            <Box sx={{ color: 'common.white' }}>
              <TextField
                placeholder='単語を入力してください'
                variant='outlined'
                size='small'
                fullWidth
                sx={{ mb: 2 }}
              />
              <Stack direction='row' spacing={1} flexWrap='wrap' gap={1} sx={{ color: 'common.white' }}>
                <Chip label='AAAA' onDelete={() => {}} size='small' />
                <Chip label='BBBBB' onDelete={() => {}} size='small' />
              </Stack>
            </Box>
          ),
        },
      ]}
      actions={
        <>
          <Stack bgcolor='common.white' borderRadius={1} sx={{ color: 'common.white' }}>
            <Button variant='outlined' color='inherit'>
              クリア
            </Button>
          </Stack>
          <Button
            variant='contained'
            color='primary'
            sx={{ flexGrow: 1, color: 'common.white' }}
            onClick={handleSearch}
            loading={isLoading}
          >
            絞り込む
          </Button>
        </>
      }
      open={isOpen}
      onToggle={onToggle}
      sx={{
        color: 'common.white',
      }}
    />
  );
};
