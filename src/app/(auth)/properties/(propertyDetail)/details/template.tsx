'use client';

import { Box, Container, Divider } from '@mui/material';
import type React from 'react';
import SideNaviList from '@/feature/propertiesDetails/components/sideNaviList';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Container sx={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
      <SideNaviList />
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
