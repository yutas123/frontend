'use client';

import { Close } from '@mui/icons-material';
import { Divider, IconButton, LinearProgress, List, ListItem, ListItemText, Typography } from '@mui/material';
import React from 'react';
import type { UploadFile } from '../types/documentUpload';

interface SelectedFileListProps {
  files: UploadFile[];
  removeFile: (index: number) => void;
  isReady: boolean;
}

export const SelectedFileList: React.FC<SelectedFileListProps> = ({ files, removeFile, isReady }) => {
  const secondaryAction = (index: number, hasUploaded: boolean) => {
    if (isReady) {
      return (
        <IconButton edge='end' onClick={() => removeFile(index)}>
          <Close />
        </IconButton>
      );
    } else if (hasUploaded) {
      return <Typography variant='body2'>完了</Typography>;
    }
  };

  const progressBar = (file: UploadFile) => {
    console.log('file', file.progress);
    if (!isReady && !file.hasUploaded) {
      return <LinearProgress variant='determinate' value={file.progress} />;
    }
  };

  return (
    <List sx={{ width: '100%' }}>
      {files.map((file, index) => (
        <React.Fragment key={file.name}>
          <ListItem secondaryAction={secondaryAction(index, file.hasUploaded)}>
            <ListItemText primary={file.name} />
          </ListItem>
          {progressBar(file)}
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
};
