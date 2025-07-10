'use client';

import { Box } from '@mui/material';
import type React from 'react';
import SearchTitle from '@/modules/appshell/Title/components/Search';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box component='main'>
      <SearchTitle />
      {children}
    </Box>
  );
};

export default Template;
