'use client';

import { Box, Divider, Typography } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import { useHead } from '@/modules/head';
/**
 * 全文検索画面
 * URL: /properties/search/
 * 仕様: SRC-01-01
 */

export default function PropertiesSearchPage() {
  const { meta } = useHead({ title: '全文検索' });
  const searchParams = useSearchParams();
  const q = searchParams.get('q');

  return (
    <Box>
      <Typography variant='h5'>{meta.title}</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography variant='body1'>検索ワード: {q}</Typography>
    </Box>
  );
}
