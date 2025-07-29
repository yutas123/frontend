'use client';

import { Box, Drawer, drawerClasses, Stack, type SxProps, svgIconClasses, type Theme, Typography } from '@mui/material';
import { pickersInputBaseClasses, pickersSectionListClasses } from '@mui/x-date-pickers';
import NarrowDown from './NarrowDown';
import { theme } from './theme';

export interface NarrowDownItem {
  label: string;
  children: React.ReactNode;
}

export interface NarrowDownDrawerProps {
  open: boolean;
  onToggle: () => void;
  title: string;
  items?: NarrowDownItem[];
  sx?: SxProps<Theme>;
  actions?: React.ReactNode;
  drawerHeight?: number;
  drawerWidth?: number;
}

const NarrowDownDrawer: React.FC<NarrowDownDrawerProps> = (props) => {
  const { open, onToggle, title, items, sx, actions, drawerHeight = 92, drawerWidth = 297 } = props;
  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .${drawerClasses.paper}`]: {
          width: drawerWidth,
          overflow: 'visible',
          height: `calc(100vh - ${drawerHeight}px)`,
          top: drawerHeight,
          backgroundColor: (theme) => theme.palette.secondaryBlueGray['800'],
        },
        // [`& .${svgIconClasses.root}`]: {
        //   fill: theme.palette.common.white,
        // },
        [`& .${pickersInputBaseClasses.root}`]: {
          backgroundColor: theme.palette.blueGrey[50],
          fontSize: theme.typography.body_sm_regular,
          [`& .${svgIconClasses.root}`]: {
            // display: 'none',
            fill: theme.palette.primary.main,
            fontSize: '1rem',
          },
        },
        [`& .${pickersSectionListClasses.root}`]: {
          py: 1,
          px: 0,
        },
        ...sx,
      }}
      variant='persistent'
      anchor='left'
      open={open}
    >
      <NarrowDown
        isOpen={open}
        onClick={onToggle}
        sx={{ position: 'absolute', top: '16px', right: '-40px', visibility: 'visible' }}
      />
      <Stack px={3} pt={2} pb={2} sx={{ position: 'sticky', top: 0, zIndex: 1, bgcolor: 'secondaryBlueGray.800' }}>
        <Typography variant='body_sm_bold' color='secondaryBlueGray.300'>
          {title}
        </Typography>
      </Stack>
      <Stack
        direction='column'
        justifyContent='start'
        px={3}
        pt={1}
        pb={3}
        gap={3}
        sx={{ flexGrow: 1, overflow: 'auto', maxHeight: `calc(100vh - ${drawerHeight}px)` }}
      >
        {items?.map((item, index) => {
          return (
            <Stack key={`${item.label}-${index}`} direction='column' justifyContent='start' gap={0.875}>
              <Typography variant='body_sm_regular' color='secondaryBlueGray.300'>
                {item.label}
              </Typography>
              <Box sx={{ fontSize: (theme) => theme.typography.body_md_regular }}>{item.children}</Box>
            </Stack>
          );
        })}
      </Stack>
      {actions && (
        <Stack
          direction='row'
          justifyContent='center'
          alignItems='center'
          alignContent='center'
          p={3}
          gap={3}
          bgcolor='secondaryBlueGray.700'
        >
          {actions}
        </Stack>
      )}
    </Drawer>
  );
};

export default NarrowDownDrawer;
