'use client';

import Box from '@mui/material/Box';
import { type SxProps, styled, type Theme } from '@mui/material/styles';
import { type ReactNode, useEffect, useState } from 'react';

const Main = styled('div', { shouldForwardProp: (prop) => prop !== 'open' })<{
  open?: boolean;
  drawerWidth?: number;
}>(({ theme, drawerWidth = 296 }) => ({
  flexGrow: 1,
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: -drawerWidth,
  // maxWidth: '100%',
  position: 'relative',
  // overflow: 'hidden',
  variants: [
    {
      props: ({ open }) => open,
      style: {
        transition: theme.transitions.create('margin', {
          easing: theme.transitions.easing.easeOut,
          duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: 0,
      },
    },
  ],
}));

export interface NarrowDownLayoutProps {
  sidebar: ReactNode;
  children?: ReactNode;
  isOpen?: boolean;
  sx?: SxProps<Theme>;
}

const NarrowDownLayout: React.FC<NarrowDownLayoutProps> = (props) => {
  const { children, sidebar, isOpen = false, sx = {} } = props;
  const [open, setOpen] = useState(isOpen);

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  return (
    <Box sx={{ display: 'flex', position: 'relative', ...sx }}>
      {sidebar}
      <Main open={open}>{children}</Main>
    </Box>
  );
};

export default NarrowDownLayout;
