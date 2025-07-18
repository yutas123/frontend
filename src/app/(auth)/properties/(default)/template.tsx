'use client';

import { Box, Container } from '@mui/material';
import type React from 'react';
import { AddPropertyDialogProvider } from '@/feature/properties/hooks/useAddPropertyDialog';
import DefaultTitle from '@/modules/appshell/Title/components/Default';
import { useHead } from '@/modules/head';

const Template = ({ children }: { children: React.ReactNode }) => {
  const { meta } = useHead({ title: '物件一覧' });
  return (
    <AddPropertyDialogProvider>
      <Box
        component='section'
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <DefaultTitle title={meta.title ?? ''} />
        <Container sx={{ p: 2 }}>{children}</Container>
      </Box>
    </AddPropertyDialogProvider>
  );
};

export default Template;
