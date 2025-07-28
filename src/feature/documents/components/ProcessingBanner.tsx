'use client';

import { Box, Typography } from '@mui/material';

// TODO:ページでテストケースを作成
export const ProcessingBanner = () => (
  <Box
    sx={{
      width: '100%',
      py: 3,
      bgcolor: (theme) => (theme.palette.mode === 'light' ? 'rgba(47, 118, 233, 0.1)' : 'rgba(47, 118, 233, 0.2)'),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Typography variant='body1' color='text.primary' fontWeight='bold'>
      書類解析中。反映までしばらくお待ちください。
    </Typography>
  </Box>
);
