import { Box } from '@mui/material';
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
    <Box sx={{ width: '100%' }}>
      {navbar}
      {sidebar}
      <Main sx={{ height: '100vh' }}>
        <DrawerHeader />
        {children}
      </Main>
    </Box>
  );
};

export default Layout;
