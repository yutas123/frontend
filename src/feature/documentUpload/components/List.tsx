import { Close } from '@mui/icons-material';
import { Divider, IconButton, LinearProgress, List, ListItem, ListItemText, Typography } from '@mui/material';
import React from 'react';
import type { SelectedFile } from '../types/documentUpload';

interface SelectedFileListProps {
  files: SelectedFile[];
  removeFile: (index: number) => void;
  isReady: boolean;
}

export const SelectedFileList: React.FC<SelectedFileListProps> = ({ files, removeFile, isReady }) => {
  const secondaryAction = (index: number, progress: number) => {
    if (isReady) {
      return (
        <IconButton edge='end' onClick={() => removeFile(index)}>
          <Close />
        </IconButton>
      );
    } else if (progress === 100) {
      return <Typography variant='body2'>完了</Typography>;
    }
  };
  const progressBar = (progress: number) => {
    if (!isReady && progress < 100) {
      return <LinearProgress />;
    }
  };

  return (
    <List sx={{ width: '100%' }}>
      {files.map((file, index) => (
        <React.Fragment key={file.file.name}>
          <ListItem secondaryAction={secondaryAction(index, file.progress)}>
            <ListItemText primary={file.file.name} />
          </ListItem>
          {progressBar(file.progress)}
          {/* プログレスバーは一旦仮置き */}
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
};
