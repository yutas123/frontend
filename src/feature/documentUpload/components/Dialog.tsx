'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDocumentUpload } from '../hooks/useDocumentUpload';
import type { UploadFile, UploadFileSchemaType } from '../types/documentUpload';
import { uploadFileSchema } from '../types/schema';
import { SelectedFileList } from './List';
import { SelectFile } from './SelectFile';

interface DocumentUploadDialogProps {
  // open: boolean;
  onClose: () => void;
  propertyId: string;
}

export const DocumentUploadDialog: React.FC<DocumentUploadDialogProps> = ({ onClose, propertyId }) => {
  const STATUS = {
    READY: 'ready',
    IN_PROGRESS: 'inProgress',
    COMPLETED: 'completed',
  };

  const [status, setStatus] = useState(STATUS.READY);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const { control, setValue, trigger, reset, getFieldState, formState } = useForm<UploadFileSchemaType>({
    resolver: zodResolver(uploadFileSchema),
    defaultValues: { fileWithPath: [] },
  });

  const { handleOnChange, addFiles, handleRemoveFile, uploadFiles } = useDocumentUpload(
    fileList,
    setFileList,
    setValue,
    trigger,
    getFieldState,
    formState
  );

  const onClickCancel = () => {
    reset();
    onClose();
  };

  const onClickUpload = async () => {
    setStatus(STATUS.IN_PROGRESS);
    try {
      await uploadFiles(propertyId);
      setStatus(STATUS.COMPLETED);
    } catch {
      // TODO: エラーハンドリング
    }
  };

  const dialogContent = () => {
    if (status === STATUS.READY) {
      return (
        <SelectFile
          fileList={fileList}
          setFileList={setFileList}
          control={control}
          trigger={trigger}
          setFormValue={setValue}
          handleOnChange={handleOnChange}
          addFiles={addFiles}
        />
      );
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
        <Button color='secondary' variant='outlined' onClick={onClose}>
          閉じる
        </Button>
      );
    } else {
      return (
        <Stack direction='row' spacing={2}>
          <Button color='secondary' variant='outlined' onClick={onClickCancel} disabled={status !== STATUS.READY}>
            キャンセル
          </Button>
          <Button variant='contained' onClick={onClickUpload} disabled={status !== STATUS.READY || !fileList.length}>
            アップロード
          </Button>
        </Stack>
      );
    }
  };

  return (
    <Dialog open maxWidth='sm' fullWidth data-testid='DocumentUploadDialog_DOC-01-02-A'>
      <DialogTitle>
        <Typography variant='body_md_bold'>書類アップロード</Typography>
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={1} alignItems='center'>
          {dialogContent()}
          <SelectedFileList files={fileList} removeFile={handleRemoveFile} isReady={status === STATUS.READY} />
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
