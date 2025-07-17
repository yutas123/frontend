'use client';

import { Button, Dialog, DialogActions, DialogContent, Stack, Typography } from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import { DocumentUploadDialog } from '@/feature/documentUpload';

interface RegistrationCompleteDialogProps {
  propertyId: string;
}

export const RegistrationCompleteDialog: React.FC<RegistrationCompleteDialogProps> = ({ propertyId }) => {
  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState<boolean>(true);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState<boolean>(false);

  const onCloseCompleteDialog = () => {
    setIsCompleteDialogOpen(false);
  };
  const onNext = () => {
    setIsUploadDialogOpen(true);
  };
  const onCloseUploadDialog = () => {
    onCloseCompleteDialog();
    setIsUploadDialogOpen(false);
  };

  return (
    <>
      <Dialog maxWidth='xs' open={isCompleteDialogOpen}>
        <DialogContent dividers>
          <Stack
            alignItems='center'
            spacing={3}
            sx={(theme) => ({
              padding: theme.spacing(2.5, 3),
            })}
          >
            <Typography variant='body_md_bold'>物件登録が完了しました</Typography>
            <Typography variant='body_md_regular' align='center'>
              解析書類がある場合、続けて書類をアップロードできます。アップロードをしますか？
            </Typography>
          </Stack>
        </DialogContent>

        <DialogActions
          sx={(theme) => ({
            padding: theme.spacing(1.5),
            justifyContent: 'center',
          })}
        >
          <Stack direction='row' spacing={2}>
            <Button variant='outlined' onClick={onCloseCompleteDialog}>
              スキップ
            </Button>
            <Button variant='contained' onClick={onNext}>
              アップロード
            </Button>
          </Stack>
        </DialogActions>
      </Dialog>
      {isUploadDialogOpen && <DocumentUploadDialog onClose={onCloseUploadDialog} propertyId={propertyId} />}
    </>
  );
};
