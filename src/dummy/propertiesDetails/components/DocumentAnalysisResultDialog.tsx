'use client';

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import type React from 'react';

interface DocumentImportDialogProps {
  open: boolean;
  onClose: () => void;
  documents: string[];
  isLoading: boolean;
}

export const DocumentImportDialog: React.FC<DocumentImportDialogProps> = ({ open, onClose, documents, isLoading }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth='sm' fullWidth>
      <DialogTitle>書類解析結果取込（β版テスト）</DialogTitle>
      <DialogContent dividers>
        {isLoading ? (
          <Box display='flex' justifyContent='center' alignItems='center' p={3}>
            <CircularProgress />
            <Typography ml={2}>書類を取り込み中...</Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            <Typography align='center'>以下の書類を取り込みました（{documents.length} 件）</Typography>

            {documents.length > 0 ? (
              <List dense>
                {documents.map((fileName) => (
                  <ListItem key={fileName}>
                    <ListItemText primary={fileName} />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography align='center' color='text.secondary'>
                取り込まれた書類がありません
              </Typography>
            )}
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose} disabled={isLoading}>
          閉じる
        </Button>
      </DialogActions>
    </Dialog>
  );
};
