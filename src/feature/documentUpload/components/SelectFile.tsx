'use client';

import { Folder, WarningAmberOutlined } from '@mui/icons-material';
import { Button, Paper, Stack, Typography } from '@mui/material';
import { type FileWithPath, useDropzone } from 'react-dropzone';
import { type Control, type UseFormSetValue, type UseFormTrigger, useController } from 'react-hook-form';
import type { UploadFile, UploadFileSchemaType } from '../types/documentUpload';
import { uploadFileField } from '../types/schema';

interface SelctFileProps {
  fileList: UploadFile[];
  setFileList: React.Dispatch<React.SetStateAction<UploadFile[]>>;
  trigger: UseFormTrigger<UploadFileSchemaType>;
  setFormValue: UseFormSetValue<UploadFileSchemaType>;
  control: Control<UploadFileSchemaType>;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  addFiles: (files: FileWithPath[]) => Promise<void>;
}

export const SelectFile: React.FC<SelctFileProps> = ({ control, trigger, setFormValue, handleOnChange, addFiles }) => {
  const { field } = useController({
    control,
    name: 'fileWithPath',
  });

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles: FileWithPath[]) => {
      console.log(acceptedFiles);
      field.onChange(acceptedFiles);
      addFiles(acceptedFiles);
      setFormValue('fileWithPath', acceptedFiles);
      trigger('fileWithPath');
    },
    noClick: true,
  });

  return (
    <>
      <Stack direction='row' alignItems='center' spacing={0.5}>
        <WarningAmberOutlined color='warning' />
        <Typography variant='caption' color='warning'>
          手書き編集項目がある場合、書類をアップロードすると上書きされます。
        </Typography>
      </Stack>

      <Paper
        {...getRootProps()}
        variant='outlined'
        sx={(theme) => ({
          border: '2px dashed',
          borderColor: theme.palette.primary.main,
          padding: theme.spacing(2),
          textAlign: 'center',
          backgroundColor: theme.palette.primaryBlue[50],
          width: '100%',
        })}
      >
        <input {...getInputProps()} />
        <Stack alignItems='center' spacing={1}>
          <Typography variant='body_sm_regular'>こちらにドラッグ＆ドロップもしくは</Typography>
          <Stack direction='row' spacing={1}>
            {/* TODO: ボタンデザイン決定次第変更予定 */}
            <Button
              variant='outlined'
              component='label'
              startIcon={<Folder />}
              sx={{
                backgroundColor: 'white',
              }}
            >
              フォルダを選択
              <input
                type='file'
                multiple
                /* @ts-expect-error */
                webkitdirectory=''
                directory=''
                hidden
                onChange={handleOnChange}
              />
            </Button>
            <Button
              variant='outlined'
              component='label'
              startIcon={<Folder />}
              sx={{
                backgroundColor: 'white',
              }}
            >
              ファイルを選択
              <input type='file' multiple hidden onChange={handleOnChange} accept={uploadFileField.type.toString()} />
            </Button>
          </Stack>
          <Typography variant='caption'>アップロード可能形式：zip / jpeg / png / pdf</Typography>
        </Stack>
      </Paper>
    </>
  );
};
