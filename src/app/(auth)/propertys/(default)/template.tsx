'use client';

import { Box } from '@mui/material';
import type React from 'react';
import DefaultTitle from '@/modules/appshell/Title/components/Default';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box component='main'>
      <DefaultTitle />
      {children}
    </Box>
  );
};

export default Template;
