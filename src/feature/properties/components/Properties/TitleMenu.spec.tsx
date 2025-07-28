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

  /**
   * case_id: PRP-01-01-A-4-1
   * case: 3点リーダーボタンの表示確認
   * test_method: コンポーネントをレンダリングする
   * expected: 3点リーダーボタンが表示される
   */
  it('3点リーダーボタンが正しく表示される', async () => {
    const { getByTestId } = render(<ToolbarMenu />);

    // 3点リーダーボタンが表示される（data-testid=PRP-01-01-A-4）
    const menuButton = getByTestId('PRP-01-01-A-4');
    expect(menuButton).toBeInTheDocument();

    // MoreHorizアイコンが含まれる
    const icon = getByTestId('MoreHorizIcon');
    expect(icon).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-A-4-2
   * case: 3点リーダーボタンクリック時の動作
   * test_method: 3点リーダーボタンをクリックする
   * expected: PRP-01-01-C ポップアップが表示される
   */
  it('3点リーダーボタンをクリックするとポップアップが開く', async () => {
    const { getByTestId, getByText } = render(<ToolbarMenu />);

    // 初期状態ではポップアップは表示されていない
    const initialPopup = getByTestId('PRP-01-01-C');
    expect(initialPopup).toBeNull();

    // 3点リーダーボタンをクリック
    const menuButton = getByTestId('PRP-01-01-A-4');
    expect(menuButton).toBeInTheDocument();
    menuButton.click();

    // ポップアップ（PRP-01-01-C）が表示される
    await new Promise((resolve) => setTimeout(resolve, 100));
    const popup = getByTestId('PRP-01-01-C');
    expect(popup).toBeInTheDocument();

    // ポップアップ内のラベル（PRP-01-01-C-1）が表示される
    expect(getByText('ダウンロード')).toBeInTheDocument();

    // ポップアップ内の項目（PRP-01-01-C-2）が表示される
    const menuItem = getByTestId('PRP-01-01-C-2');
    expect(menuItem).toBeInTheDocument();
    expect(getByText('物件一覧（csv）')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-C-2-1
   * case: ダウンロード項目クリック時の動作
   * test_method: ダウンロード項目をクリックする
   * expected: ローディング状態になりCSVダウンロードが実行される
   */
  it('ダウンロード項目をクリックするとローディング状態になる', async () => {
    const { getByTestId } = render(<ToolbarMenu />);

    // 3点リーダーボタンをクリック
    const menuButton = getByTestId('PRP-01-01-A-4');
    menuButton.click();

    // ポップアップが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // ダウンロード項目（PRP-01-01-C-2）をクリック
    const downloadItem = getByTestId('PRP-01-01-C-2');
    expect(downloadItem).toBeInTheDocument();

    downloadItem.click();

    // ローディング状態の確認
    await new Promise((resolve) => setTimeout(resolve, 50));

    // ローディングアイコンが表示される
    const loadingIcon = getByTestId('.MuiCircularProgress-root');
    expect(loadingIcon).toBeInTheDocument();

    // メニューアイテムが無効になる
    expect(downloadItem).toHaveClass('Mui-disabled');
  });

  /**
   * case_id: PRP-01-01-C-2-2
   * case: ダウンロード完了後の動作
   * test_method: ダウンロード項目をクリックし完了まで待機する
   * expected: ポップアップが閉じる
   */
  it('ダウンロード完了後にポップアップが閉じる', async () => {
    const { getByTestId } = render(<ToolbarMenu />);

    // 3点リーダーボタンをクリック
    const menuButton = getByTestId('[data-testid="PRP-01-01-A-4"]');
    menuButton.click();

    // ポップアップが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // ダウンロード項目をクリック
    const downloadItem = getByTestId('[data-testid="PRP-01-01-C-2"]');
    expect(downloadItem).toBeInTheDocument();
    downloadItem.click();

    // ダウンロード完了まで待つ（1秒 + バッファ）
    await new Promise((resolve) => setTimeout(resolve, 1100));

    // ポップアップ（PRP-01-01-C）が閉じることを確認
    const popup = getByTestId('[data-testid="PRP-01-01-C"]');
    expect(popup).toBeNull();
  });

  /**
   * case_id: PRP-01-01-C-3
   * case: outsideClickでポップアップが閉じる動作
   * test_method: ポップアップの外側をクリックする
   * expected: ポップアップが非表示になる
   */
  it('ポップアップ外をクリックするとポップアップが閉じる', async () => {
    const { getByTestId } = render(<ToolbarMenu />);

    // 3点リーダーボタンをクリック
    const menuButton = getByTestId('[data-testid="PRP-01-01-A-4"]');
    menuButton.click();

    // ポップアップが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));
    const popup = getByTestId('[data-testid="PRP-01-01-C"]');
    expect(popup).toBeInTheDocument();

    // 外側をクリック（backdrop）
    const backdrop = getByTestId('.MuiBackdrop-root');
    if (backdrop) {
      backdrop.click();

      // ポップアップが閉じるのを待つ
      await new Promise((resolve) => setTimeout(resolve, 100));

      // ポップアップ（PRP-01-01-C）が閉じることを確認
      const closedPopup = getByTestId('[data-testid="PRP-01-01-C"]');
      expect(closedPopup).toBeNull();
    }
  });

  /**
   * case_id: PRP-01-01-C-1-1
   * case: ポップアップのラベル表示確認
   * test_method: ポップアップを開いてラベルを確認する
   * expected: ダウンロードラベルが正しく表示される
   */
  it('ポップアップのラベルが正しく表示される', async () => {
    const { getByTestId, baseElement } = render(<ToolbarMenu />);

    // 3点リーダーボタンをクリック
    const menuButton = getByTestId('[data-testid="PRP-01-01-A-4"]');
    menuButton.click();

    // ポップアップが表示されるのを待つ
    await new Promise((resolve) => setTimeout(resolve, 100));

    // ラベル（PRP-01-01-C-1）の内容を確認
    const labelElement = getByTestId('[data-testid="PRP-01-01-C-1"]');
    expect(labelElement).toBeInTheDocument();
    expect(baseElement.textContent).toContain('ダウンロード');
  });
});
