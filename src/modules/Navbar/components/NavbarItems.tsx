import { Business, Search } from '@mui/icons-material';
import { usePathname } from 'next/navigation';
import type React from 'react';
import { useCallback, useMemo } from 'react';
import { NavbarButton } from '@/shared/ui/Navbar/Button';

/**
 * ナビゲーションアイテムコンポーネント
 * アプリケーションの主要なナビゲーション項目を管理
 */
export const NavbarItems: React.FC = () => {
  const pathname = usePathname();
  const isPathActive = useCallback((path: string): boolean => pathname.startsWith(path), [pathname]);
  const navbarItems = useMemo(() => {
    return [
      <NavbarButton
        key='properties'
        icon={<Business fontSize='small' />}
        active={isPathActive('/properties')}
        link='/properties'
      >
        物件一覧
      </NavbarButton>,
      <NavbarButton
        key='ai-assistant'
        icon={<Search fontSize='small' />}
        active={isPathActive('/ai-assistant')}
        link='/ai-assistant'
      >
        AIアシスタント
      </NavbarButton>,
    ];
  }, [isPathActive]);

  return <>{navbarItems}</>;
};
