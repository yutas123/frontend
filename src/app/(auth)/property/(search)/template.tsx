'use client';

import { Box, Container } from '@mui/material';
import type React from 'react';
import SearchTitle from '@/modules/appshell/Title/components/Search';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box
      component='section'
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <SearchTitle />
      <Container sx={{ p: 2 }}>{children}</Container>
    </Box>
  );
};

export default Template;
