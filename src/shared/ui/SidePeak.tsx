'use client';

import Close from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
import Drawer, { drawerClasses } from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import type { SxProps, Theme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { type ReactNode, useEffect, useState } from 'react';

export interface SidePeakProps {
  title?: string;
  children?: ReactNode;
  onAction?: () => void;
  onSecondaryAction?: () => void;
  actionLabel?: string;
  secondaryActionLabel?: string;
  actionLoading?: boolean;
  sx?: SxProps<Theme>;
  isOpen?: boolean;
  onClose?: () => void;
  drawerWidth?: number;
  drawerTop?: number;
}

const SidePeak: React.FC<SidePeakProps> = ({
  title = 'Title',
  children,
  onAction,
  onSecondaryAction,
  actionLabel,
  secondaryActionLabel,
  actionLoading,
  sx = {},
  isOpen,
  onClose,
  drawerWidth = 338,
  drawerTop = 40,
}) => {
  const [open, setOpen] = useState(isOpen || false);

  useEffect(() => {
    setOpen(isOpen || false);
  }, [isOpen]);

  const handleClose = () => {
    setOpen(false);
    onClose?.();
  };

  return (
    <Drawer
      anchor='right'
      variant='persistent'
      open={open}
      onClose={handleClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .${drawerClasses.paper}`]: {
          width: drawerWidth,
          overflow: 'visible',
          height: `calc(100vh - ${drawerTop}px)`,
          top: drawerTop,
        },
        ...sx,
      }}
    >
      <Stack
        direction='row'
        justifyContent='space-between'
        alignItems='center'
        px={3}
        py={2}
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1,
          bgcolor: 'common.white',
          borderBottom: '1px solid',
          borderColor: 'grey.300',
        }}
      >
        <Typography variant='body_md_bold' color='blueGrey.700'>
          {title}
        </Typography>
        <IconButton onClick={handleClose} sx={{ p: 0 }}>
          <Close />
        </IconButton>
      </Stack>

      <Stack
        direction='column'
        justifyContent='start'
        alignItems='center'
        px={3}
        py={2}
        sx={{
          flexGrow: 1,
          overflow: 'auto',
        }}
      >
        {children}
      </Stack>

      {(actionLabel || secondaryActionLabel) && (
        <Stack
          direction='row'
          justifyContent={actionLabel && secondaryActionLabel ? 'space-between' : 'center'}
          alignItems='center'
          px={1}
          py={2}
          gap={2}
          sx={{
            borderTop: '1px solid',
            borderColor: 'grey.300',
          }}
        >
          {secondaryActionLabel && (
            <Button
              variant='outlined'
              color='inherit'
              onClick={onSecondaryAction}
              sx={actionLabel && secondaryActionLabel ? { flex: 1 } : {}}
            >
              {secondaryActionLabel}
            </Button>
          )}
          {actionLabel && (
            <Button
              variant='contained'
              color='primary'
              onClick={onAction}
              sx={actionLabel && secondaryActionLabel ? { flex: 1 } : {}}
              loading={actionLoading}
            >
              {actionLabel}
            </Button>
          )}
        </Stack>
      )}
    </Drawer>
  );
};

export default SidePeak;
