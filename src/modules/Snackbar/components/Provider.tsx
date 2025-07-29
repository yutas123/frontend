'use client';

import CloseIcon from '@mui/icons-material/Close';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import Slide from '@mui/material/Slide';
import Snackbar from '@mui/material/Snackbar';
import React, { type ReactNode, useCallback, useEffect } from 'react';
import { SnackbarProvider as SnackbarStoreProvider, useSnackbarContext } from '../hooks/useSnackbarContext';

function SlideTransition(props: React.ComponentProps<typeof Slide>) {
  return <Slide {...props} direction='down' />;
}

interface SnackbarProviderProps {
  children: ReactNode;
}

const SnackbarComponent = () => {
  const open = useSnackbarContext((state) => state.open);
  const currentMessage = useSnackbarContext((state) => state.currentMessage);
  const closeSnackbar = useSnackbarContext((state) => state.closeSnackbar);
  const removeMessage = useSnackbarContext((state) => state.removeMessage);

  const handleClose = useCallback(() => {
    closeSnackbar();
    // Remove the message after transition completes
    if (currentMessage) {
      setTimeout(() => {
        removeMessage(currentMessage.id);
      }, 300);
    }
  }, [closeSnackbar, removeMessage, currentMessage]);

  // Auto-hide functionality
  useEffect(() => {
    if (open && currentMessage?.autoHideDuration) {
      const timer = setTimeout(() => {
        handleClose();
      }, currentMessage.autoHideDuration);

      return () => clearTimeout(timer);
    }
  }, [open, currentMessage, handleClose]);

  if (!currentMessage) {
    return null;
  }

  const { message, severity } = currentMessage;

  return (
    <>
      {severity ? (
        <Snackbar
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
          open={open}
          onClose={handleClose}
          action={
            <IconButton size='small' aria-label='close' color='inherit' onClick={handleClose}>
              <CloseIcon fontSize='small' />
            </IconButton>
          }
          TransitionComponent={SlideTransition}
          sx={{
            top: { xs: 144, sm: 144, md: 144, lg: 144, xl: 144 },
          }}
        >
          <Alert onClose={handleClose} severity={severity} variant='standard'>
            {message}
          </Alert>
        </Snackbar>
      ) : (
        <Snackbar
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          open={open}
          onClose={handleClose}
          message={message}
          action={
            <IconButton size='small' aria-label='close' color='inherit' onClick={handleClose}>
              <CloseIcon fontSize='small' />
            </IconButton>
          }
          slots={{
            transition: SlideTransition,
          }}
          sx={{ top: 7 }}
        />
      )}
    </>
  );
};

export function SnackbarProvider({ children }: SnackbarProviderProps) {
  return (
    <SnackbarStoreProvider>
      {children}
      <SnackbarComponent />
    </SnackbarStoreProvider>
  );
}
