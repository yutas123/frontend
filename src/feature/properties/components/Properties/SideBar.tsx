import { Box, Button, Checkbox, Chip, FormControlLabel, FormGroup, Stack, TextField, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type { Dayjs } from 'dayjs';
import { useState } from 'react';
import NarrowDownDrawer from '@/shared/ui/NarrowDownDrawer';

interface SideBarProps {
  isOpen: boolean;
  onToggle: () => void;
  onSearch: () => void;
  isLoading: boolean;
}

export const SideBar = ({ isOpen, onToggle, onSearch, isLoading }: SideBarProps) => {
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);

  const handleSearchProperties = () => {
    onSearch();
  };

  const handleClear = () => {
    setStartDate(null);
    setEndDate(null);
  };

  return (
    <NarrowDownDrawer
      title='絞り込み検索'
      items={[
        {
          label: '主要用途',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel control={<Checkbox defaultChecked />} label='住宅' />
              <FormControlLabel control={<Checkbox />} label='事務所' />
              <FormControlLabel control={<Checkbox />} label='物流' />
              <FormControlLabel control={<Checkbox />} label='商業' />
              <FormControlLabel control={<Checkbox />} label='ホテル・旅館' />
              <FormControlLabel control={<Checkbox />} label='公共施設' />
              <FormControlLabel control={<Checkbox />} label='複合' />
              <FormControlLabel control={<Checkbox />} label='その他' />
            </FormGroup>
          ),
        },
        {
          label: '情報入手ルート',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel control={<Checkbox />} label='直接' />
              <FormControlLabel control={<Checkbox defaultChecked />} label='社内' />
              <FormControlLabel control={<Checkbox />} label='仲介' />
            </FormGroup>
          ),
        },
        {
          label: 'ステータス',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel control={<Checkbox />} label='保有中' />
              <FormControlLabel control={<Checkbox defaultChecked />} label='検討中' />
              <FormControlLabel control={<Checkbox />} label='検討断念' />
              <FormControlLabel control={<Checkbox />} label='売却済' />
            </FormGroup>
          ),
        },
        {
          label: 'ドロップ理由',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel control={<Checkbox />} label='価格' />
              <FormControlLabel control={<Checkbox defaultChecked />} label='立地' />
              <FormControlLabel control={<Checkbox />} label='他決' />
              <FormControlLabel control={<Checkbox />} label='その他' />
            </FormGroup>
          ),
        },
        {
          label: '検討開始日',
          children: (
            <Stack spacing={0.5} direction='row' sx={{ color: 'common.white', maxWidth: '100%' }}>
              <DatePicker
                label='YYY/M/D'
                value={startDate}
                onChange={(newValue) => {
                  setStartDate(newValue);
                }}
              />
              <Typography variant='body_sm_regular'>~</Typography>
              <DatePicker
                label='YYY/M/D'
                value={endDate}
                onChange={(newValue) => {
                  setEndDate(newValue);
                }}
              />
            </Stack>
          ),
        },
        {
          label: '購入日',
          children: (
            <Stack spacing={0.5} direction='row' sx={{ color: 'common.white', maxWidth: '100%' }}>
              <DatePicker
                label='YYY/M/D'
                value={startDate}
                onChange={(newValue) => {
                  setStartDate(newValue);
                }}
              />
              <Typography variant='body_sm_regular'>~</Typography>
              <DatePicker
                label='YYY/M/D'
                value={endDate}
                onChange={(newValue) => {
                  setEndDate(newValue);
                }}
              />
            </Stack>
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
            <Button variant='outlined' color='secondary' onClick={handleClear}>
              クリア
            </Button>
          </Stack>
          <Button
            variant='contained'
            color='primary'
            sx={{ flexGrow: 1, color: 'common.white' }}
            onClick={handleSearchProperties}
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
