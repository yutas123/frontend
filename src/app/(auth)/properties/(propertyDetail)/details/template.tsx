'use client';

import { Box, Divider, Stack } from '@mui/material';
import type React from 'react';
import SideNaviList from '@/feature/propertiesDetails/components/sideNaviList';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Stack direction='row' spacing={2}>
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
    </Stack>
  );
};

export default Template;
