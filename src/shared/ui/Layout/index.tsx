import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import type * as React from 'react';
import DrawerHeader from '@/shared/ui/Layout/DrawerHeader';
import Main from '@/shared/ui/Layout/Main';
export interface LayoutProps {
  children: React.ReactNode;
  navbar: React.ReactNode;
  sidebar?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = (props) => {
  const { children, navbar, sidebar } = props;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      <AppBar
        position='fixed'
        elevation={0}
        sx={{
          backgroundColor: 'transparent',
          minHeight: 40,
        }}
      >
        {navbar}
      </AppBar>
      {sidebar}
      <Main>
        <DrawerHeader />
        {children}
      </Main>
    </Box>
  );
};

export default Layout;
