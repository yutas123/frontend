'use client';

import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import { useFile } from '../hooks';
import { SelectedFileList } from './List';
import { SelectFile } from './SelectFile';

interface DocumentUploadDialogProps {
  onClose: () => void;
}

export const DocumentUploadDialog: React.FC<DocumentUploadDialogProps> = ({ onClose }) => {
  const STATUS = {
    READY: 'ready',
    IN_PROGRESS: 'inProgress',
    COMPLETED: 'completed',
  };

  const { files, removeFile, addFiles, clearFiles, updateProgress } = useFile();
  const [status, setStatus] = useState(STATUS.READY);

  const onClickCancel = () => {
    clearFiles();
    onClose();
  };

  const onClickUpload = async () => {
    setStatus(STATUS.IN_PROGRESS);
    // ダミー処理
    for (let i = 0; i < files.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, Math.random() * 5 * 1000));
      updateProgress(i, 100);
    }
    setStatus(STATUS.COMPLETED);
  };

  const dialogContent = () => {
    if (status === STATUS.READY) {
      return <SelectFile addFiles={addFiles} />;
    }
    if (status === STATUS.IN_PROGRESS) {
      return <Typography variant='body_sm_regular'>アップロード中です</Typography>;
    }
    if (status === STATUS.COMPLETED) {
      return (
        <Typography variant='body_sm_regular' align='center'>
          アップロードが完了しました
          <br />
          書類解析中です
        </Typography>
      );
    }
  };

  const dialogActions = () => {
    if (status === STATUS.COMPLETED) {
      return (
        <Button variant='outlined' onClick={onClose}>
          閉じる
        </Button>
      );
    } else {
      return (
        <Stack direction='row' spacing={2}>
          <Button variant='outlined' onClick={onClickCancel} disabled={status !== STATUS.READY}>
            キャンセル
          </Button>
          <Button variant='contained' onClick={onClickUpload} disabled={status !== STATUS.READY || !files.length}>
            アップロード
          </Button>
        </Stack>
      );
    }
  };

  return (
    <Dialog open maxWidth='sm' fullWidth>
      <DialogTitle>
        <Typography variant='body_md_bold'>書類アップロード</Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={1} alignItems='center'>
          {dialogContent()}
          <SelectedFileList files={files} removeFile={removeFile} isReady={status === STATUS.READY} />
        </Stack>
      </DialogContent>

      <DialogActions
        sx={(theme) => ({
          padding: theme.spacing(1.5),
          justifyContent: 'center',
        })}
      >
        {dialogActions()}
      </DialogActions>
    </Dialog>
  );
};
