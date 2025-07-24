'use client';

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material';
import type React from 'react';

interface DocumentImportDialogProps {
  open: boolean;
  onClose: () => void;
}

export const DocumentImportDialog: React.FC<DocumentImportDialogProps> = ({ open, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth='sm' fullWidth>
      <DialogTitle>書類解析結果取り込み（β版）</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2}>
          <Typography align='center'>以下の書類を取り込みました</Typography>

          <Stack spacing={1}>
            {/* 仮の書類リスト */}
            <Typography>・建築確認通知書.pdf</Typography>
            <Typography>・登記簿謄本_表題部.pdf</Typography>
            <Typography>・売買契約書.pdf</Typography>
          </Stack>
        </Stack>
      </DialogContent>
      <DialogActions
        sx={{
          justifyContent: 'center',
        }}
      >
        <Button variant='outlined' onClick={onClose}>
          閉じる
        </Button>
      </DialogActions>
    </Dialog>
  );
};
