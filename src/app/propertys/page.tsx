'use client';

import { Box, Button } from '@mui/material';
import { useState } from 'react';
import { Search } from '@/shared/ui/Search';
import { Title } from '@/shared/ui/Title';

export default function PropertysPage() {
  const [query, setQuery] = useState('');

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Title text='物件一覧' />
      <Search
        placeholder='物件名・担当者名などで検索'
        searchValue={query}
        onSearch={(value) => {
          setQuery(value);
        }}
      />
      <Button
        variant='contained'
        sx={{
          '&:hover': {
            backgroundColor: 'primary.dark',
          },
        }}
      >
        新規登録
      </Button>
    </Box>
  );
}
