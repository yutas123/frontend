import type React from 'react';
import { Logo } from '@/modules/common/Logo';
import { Navbar as SharedNavbar } from '@/shared/ui/Navbar';
import { NavbarItems } from './NavbarItems';
import { ToolbarItems } from './ToolbarItems';

/**
 * ナビゲーションバーコンポーネント
 * shared/ui/Navbarのラッパーコンポーネント
 * モジュール固有のロジックとshared UIコンポーネントを分離
 */
export const Navbar: React.FC = () => {
  return (
    <SharedNavbar
      logo={<Logo />}
      navbarItem={[<NavbarItems key='navbar-items' />]}
      toolbar={[<ToolbarItems key='toolbar-items' />]}
      sx={{
        backgroundColor: 'transparent',
        minHeight: 40,
      }}
    />
  );
};
