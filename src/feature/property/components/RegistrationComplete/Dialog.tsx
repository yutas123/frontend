'use client';

import { Button, Dialog, DialogActions, DialogContent, Stack, Typography } from '@mui/material';
import type React from 'react';

interface RegistrationCompleteDialogProps {
  open: boolean;
  onClose: () => void;
}

export const RegistrationCompleteDialog: React.FC<RegistrationCompleteDialogProps> = ({ open, onClose }) => {
  const onClickUpload = () => {};

  return (
    <Dialog maxWidth='xs' open={open}>
      <DialogContent dividers>
        <Stack
          alignItems='center'
          spacing={3}
          sx={(theme) => ({
            padding: theme.spacing(2.5, 3),
          })}
        >
          <Typography variant='body_m_Bold'>物件登録が完了しました</Typography>
          <Typography variant='body_m_Regular' align='center'>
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
          <Button variant='outlined' onClick={onClose}>
            スキップ
          </Button>
          <Button variant='contained' onClick={onClickUpload}>
            アップロード
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};
