'use client';

import { Box } from '@mui/material';
import type React from 'react';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box component='main'>
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', alignItems: 'center' }}>
        <p>Tab</p>
        <p>Tab</p>
        <p>Tab</p>
        <p>Tab</p>
      </Box>
      {children}
    </Box>
  );
};

export default Template;
