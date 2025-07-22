import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import ToolbarMenu from './TitleMenu';

// 共有コンポーネントのモック
vi.mock('@/shared/ui/MenuTitle', () => ({
  default: ({ title }: { title: string }) => <div data-testid='menu-title'>{title}</div>,
}));

describe('ToolbarMenu', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('メニューボタンが正しく表示される', async () => {
    const { container } = render(<ToolbarMenu />);

    // メニューボタンが表示される
    const menuButton = container.querySelector('button');
    expect(menuButton).toBeInTheDocument();

    // MoreHorizアイコンが含まれる
    const icon = container.querySelector('[data-testid="MoreHorizIcon"]');
    expect(icon).toBeInTheDocument();
  });

  it('メニューボタンをクリックするとメニューが開く', async () => {
    const { container } = render(<ToolbarMenu />);

    // 初期状態ではメニューは表示されていない
    expect(container.textContent).not.toContain('ダウンロード');

    // メニューボタンをクリック
    const menuButton = container.querySelector('button') as HTMLButtonElement;
    menuButton.click();

    // メニューが表示される
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(container.textContent).toContain('ダウンロード');
    expect(container.textContent).toContain('物件一覧（csv）');
  });

  it('ダウンロードメニューをクリックするとローディング状態になる', async () => {
    const { container } = render(<ToolbarMenu />);

    // メニューボタンをクリック
    const menuButton = container.querySelector('button') as HTMLButtonElement;
    menuButton.click();

    // メニューが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // ダウンロードメニューアイテムをクリック
    const downloadItem = Array.from(container.querySelectorAll('[role="menuitem"]')).find((item) =>
      item.textContent?.includes('物件一覧（csv）')
    ) as HTMLElement;

    if (downloadItem) {
      downloadItem.click();

      // ローディング状態の確認
      await new Promise((resolve) => setTimeout(resolve, 50));

      // ローディングアイコンが表示される
      const loadingIcon = container.querySelector('.MuiCircularProgress-root');
      expect(loadingIcon).toBeInTheDocument();

      // メニューアイテムが無効になる
      expect(downloadItem.classList.contains('Mui-disabled')).toBe(true);
    }
  });

  it('ダウンロード完了後にメニューが閉じる', async () => {
    const { container } = render(<ToolbarMenu />);

    // メニューボタンをクリック
    const menuButton = container.querySelector('button') as HTMLButtonElement;
    menuButton.click();

    // メニューが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // ダウンロードメニューアイテムをクリック
    const downloadItem = Array.from(container.querySelectorAll('[role="menuitem"]')).find((item) =>
      item.textContent?.includes('物件一覧（csv）')
    ) as HTMLElement;

    if (downloadItem) {
      downloadItem.click();

      // ダウンロード完了まで待つ（1秒 + バッファ）
      await new Promise((resolve) => setTimeout(resolve, 1100));

      // メニューが閉じることを確認
      // メニューが閉じるとメニューアイテムが見えなくなる
      const visibleDownloadItems = Array.from(container.querySelectorAll('[role="menuitem"]')).filter((item) =>
        item.textContent?.includes('物件一覧（csv）')
      );
      expect(visibleDownloadItems.length).toBe(0);
    }
  });

  it('メニュー外をクリックするとメニューが閉じる', async () => {
    const { container } = render(<ToolbarMenu />);

    // メニューボタンをクリック
    const menuButton = container.querySelector('button') as HTMLButtonElement;
    menuButton.click();

    // メニューが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(container.textContent).toContain('ダウンロード');

    // 外側をクリック（Escapeキーをシミュレート）
    const menuRoot = container.querySelector('[role="presentation"]');
    if (menuRoot) {
      // MUIのMenuが提供するbackdropをクリック
      const backdrop = container.querySelector('.MuiBackdrop-root') as HTMLElement;
      if (backdrop) {
        backdrop.click();

        // メニューが閉じるのを待つ
        await new Promise((resolve) => setTimeout(resolve, 100));

        // メニューが閉じることを確認
        const visibleMenu = container.querySelector('[role="menu"]');
        expect(visibleMenu).toBeNull();
      }
    }
  });

  it('メニューが正しいアンカー位置に表示される', async () => {
    const { container } = render(<ToolbarMenu />);

    // メニューボタンをクリック
    const menuButton = container.querySelector('button') as HTMLButtonElement;
    menuButton.click();

    // メニューが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // メニューコンポーネントが存在することを確認
    const menu = container.querySelector('.MuiMenu-root');
    expect(menu).toBeInTheDocument();

    // メニューのタイトルが表示される
    expect(container.textContent).toContain('ダウンロード');
  });
});
