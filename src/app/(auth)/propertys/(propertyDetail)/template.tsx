'use client';

import { Box } from '@mui/material';
import type React from 'react';
import PropertyDetailsTitle from '@/modules/appshell/Title/components/PropertyDetails';

const Template = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box component='main'>
      <PropertyDetailsTitle />
      {children}
    </Box>
  );
};

export default Template;
