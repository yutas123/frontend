import type React from 'react';
import NotificationMenuButton from '@/feature/Notification/components/MenuButton';
import { LanguageMenuButton } from '@/modules/i18n';
import ToolbarMenu from './ToolbarMenu';

/**
 * ツールバーアイテムコンポーネント
 * ナビゲーションバーの右側に表示されるツール群
 */
export const ToolbarItems: React.FC = () => {
  const toolbarItems = [
    <LanguageMenuButton key='language' />,
    <NotificationMenuButton key='notifications' />,
    <ToolbarMenu key='toolbar-menu' />,
  ];

  return <>{toolbarItems}</>;
};
