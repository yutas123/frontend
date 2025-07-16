'use client';

import { Box, Container } from '@mui/material';
import type React from 'react';
import { AddPropertyDialog } from '@/feature/properties/components';
import { useAddPropertyDialog } from '@/feature/properties/hooks';
import DefaultTitle from '@/modules/appshell/Title/components/Default';
import { useHead } from '@/modules/head';

const Template = ({ children }: { children: React.ReactNode }) => {
  const { meta } = useHead({ title: '物件一覧' });
  const { isOpen, open: openDialog, close, handleConfirm } = useAddPropertyDialog();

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
      <DefaultTitle title={meta.title ?? ''} onShareClick={openDialog} />
      <Container sx={{ p: 2 }}>{children}</Container>
      <AddPropertyDialog open={isOpen} onClose={close} onConfirm={handleConfirm} />
    </Box>
  );
};

export default Template;
