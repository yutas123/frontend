'use client';

import { Box, Container, Divider } from '@mui/material';
import type React from 'react';
import PropertyDetailsNav from '@/feature/propertiesDeatils/components/Nav';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Container sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
      <PropertyDetailsNav />
      <Divider orientation='vertical' flexItem sx={{ borderColor: 'divider' }} />
      <Box
        sx={{
          flexGrow: 1,
          overflow: 'auto',
        }}
      >
        {children}
      </Box>
    </Container>
  );
};

export default Template;
