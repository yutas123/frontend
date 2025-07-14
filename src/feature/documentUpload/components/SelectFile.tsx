'use client';

import { Folder, WarningAmberOutlined } from '@mui/icons-material';
import { Button, Paper, Stack, Typography } from '@mui/material';

interface SelctFileProps {
  addFiles: (files: Array<File>) => void;
}

export const SelectFile: React.FC<SelctFileProps> = ({ addFiles }) => {
  const acceptFileTypes = '.png,.jpg,.jpeg,.tif,.pdf,.rvt.zip';

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addFiles(Array.from(event.target.files));
    }
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    if (event.dataTransfer.files) {
      addFiles(Array.from(event.dataTransfer.files));
    }
  };

  return (
    <>
      <Stack direction='row' alignItems='center' spacing={0.5}>
        <WarningAmberOutlined color='warning' />
        <Typography variant='caption' color='warning'>
          手書き編集項目がある場合、書類をアップロードすると上書きされます。
        </Typography>
      </Stack>

      <Paper
        variant='outlined'
        sx={(theme) => ({
          border: '2px dashed',
          borderColor: theme.palette.primary.main,
          padding: theme.spacing(2),
          textAlign: 'center',
          backgroundColor: theme.palette.primaryBlue[50],
          width: '100%',
        })}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <Stack alignItems='center' spacing={1}>
          <Typography variant='body_sm_regular'>こちらにドラッグ＆ドロップもしくは</Typography>
          <Button
            variant='outlined'
            component='label'
            startIcon={<Folder />}
            sx={{
              backgroundColor: 'white',
            }}
          >
            フォルダ・ファイルを選択
            <input hidden multiple type='file' onChange={handleFileChange} accept={acceptFileTypes} />
          </Button>
          <Typography variant='caption'>アップロード可能形式：zip / jpeg / png / pdf</Typography>
        </Stack>
      </Paper>
    </>
  );
};
