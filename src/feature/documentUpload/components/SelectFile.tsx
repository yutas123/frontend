'use client';

import { Folder, WarningAmberOutlined } from '@mui/icons-material';
import { Button, Paper, Stack, Typography } from '@mui/material';
import { useDropzone } from 'react-dropzone';

interface SelctFileProps {
  addFiles: (files: Array<File>) => void;
}

export const SelectFile: React.FC<SelctFileProps> = ({ addFiles }) => {
  const acceptFileTypes = '.png,.jpg,.jpeg,.tif,.pdf,.rvt,.zip';

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addFiles(Array.from(event.target.files));
    }
  };

  const onDrop = (acceptedFiles: File[]) => {
    console.log(acceptedFiles);
    if (acceptedFiles) {
      addFiles(Array.from(acceptedFiles));
    }
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop, noClick: true });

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
                onChange={onFileChange}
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
              <input type='file' multiple hidden onChange={onFileChange} accept={acceptFileTypes} />
            </Button>
          </Stack>
          <Typography variant='caption'>アップロード可能形式：zip / jpeg / png / pdf</Typography>
        </Stack>
      </Paper>
    </>
  );
};
