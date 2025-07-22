'use client';

import { Box, Container } from '@mui/material';
import type React from 'react';
import { Header } from '@/feature/propertiesDetails/components';
import { PropertyDetailsProvider } from '@/feature/propertiesDetails/hooks/usePropertyDetailsContext';
import { PropertiesDetailsTitle } from '@/modules/appshell/Title/';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <PropertyDetailsProvider>
      <Box
        component='section'
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <PropertiesDetailsTitle />
        <Container sx={{ p: 2 }}>
          <Header />
          {children}
        </Container>
      </Box>
    </PropertyDetailsProvider>
  );
};

export default Template;
