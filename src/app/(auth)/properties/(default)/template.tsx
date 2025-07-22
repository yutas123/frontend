'use client';

import { Box, Container } from '@mui/material';
import type React from 'react';
import { AddPropertyDialogProvider } from '@/feature/properties/hooks/useAddPropertyDialog';
import { RegistrationCompleteProvider } from '@/feature/properties/hooks/useRegistrationComplete';
import DefaultTitle from '@/modules/appshell/Title/components/Default';
import { useHead } from '@/modules/head';

const Template = ({ children }: { children: React.ReactNode }) => {
  const { meta } = useHead({ title: '物件一覧' });
  return (
    <RegistrationCompleteProvider>
      <AddPropertyDialogProvider>
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <DefaultTitle title={meta.title ?? ''} />
          <Container maxWidth={false} sx={{ p: 3, flexGrow: 1, overflow: 'auto' }}>
            {children}
          </Container>
        </Box>
      </AddPropertyDialogProvider>
    </RegistrationCompleteProvider>
  );
};

export default Template;
