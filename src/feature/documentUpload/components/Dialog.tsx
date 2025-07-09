'use client';

import { Close, Folder, WarningAmberOutlined } from '@mui/icons-material';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material';
import { Stack } from '@mui/system';
import { useFile } from '../hooks';

interface DocumentUploadDialogProps {
  open: boolean;
  // onClose: () => void;
  // onUpload: (files: File[]) => void;
}

export const DocumentUploadDialog: React.FC<DocumentUploadDialogProps> = ({ open }) => {
  const { files, addFiles, removeFile, clearFiles } = useFile();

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

  const onClickCancel = () => {
    clearFiles();
    // モーダルをとじる
  };

  return (
    <Dialog open={open} maxWidth='sm' fullWidth>
      <DialogTitle>書類アップロード</DialogTitle>

      <DialogContent dividers>
        {/* アップロード前 */}
        <Stack spacing={1} alignItems='center'>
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
              backgroundColor: theme.palette.primary.light[50],
              width: '100%',
            })}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
          >
            <Stack alignItems='center' spacing={1}>
              <Typography>こちらにドラッグ＆ドロップもしくは</Typography>
              <Button variant='outlined' component='label' startIcon={<Folder />}>
                フォルダ・ファイルを選択
                <input hidden multiple type='file' onChange={handleFileChange} />
              </Button>
              <Typography variant='caption'>※ zip形式でのアップロードも可能です</Typography>
            </Stack>
          </Paper>

          <List sx={{ width: '100%' }}>
            {files.map((file, index) => (
              <>
                <ListItem
                  key={file.name}
                  secondaryAction={
                    <IconButton edge='end' onClick={() => removeFile(index)}>
                      <Close />
                    </IconButton>
                  }
                >
                  <ListItemText primary={file.name} />
                </ListItem>
                <Divider />
              </>
            ))}
          </List>
        </Stack>
        {/* /アップロード前 */}
      </DialogContent>

      <DialogActions
        sx={(theme) => ({
          padding: theme.spacing(1.5),
          justifyContent: 'center',
        })}
      >
        <Stack direction='row' spacing={2}>
          <Button variant='outlined' onClick={onClickCancel}>
            キャンセル
          </Button>
          <Button variant='contained'>アップロード</Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};
