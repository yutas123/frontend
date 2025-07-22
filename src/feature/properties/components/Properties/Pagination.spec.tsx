import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import Pagination from './Pagination';

describe('Pagination', () => {
  const defaultProps = {
    currentPage: 1,
    totalCount: 100,
    pageSize: 10,
    onPageChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  /**
   * case_id: PRP-01-01-B-1-1
   * case: 件数表示の確認
   * test_method: デフォルトpropsでレンダリングする
   * expected: PRP-01-01-B-1で件数が正しく表示される
   */
  it('件数が正しく表示される', async () => {
    const { getByTestId, getByText } = render(<Pagination {...defaultProps} />);

    // 件数表示（PRP-01-01-B-1）が正しい
    const countElement = getByTestId('PRP-01-01-B-1');
    expect(countElement).toBeInTheDocument();
    expect(getByText('1/100件')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-2-1
   * case: ページネーションの表示確認
   * test_method: デフォルトpropsでレンダリングする
   * expected: PRP-01-01-B-2でページネーションが正しく表示される
   */
  it('ページネーションが正しく表示される', async () => {
    const { getByTestId } = render(<Pagination {...defaultProps} />);

    // ページネーション（PRP-01-01-B-2）コンポーネントが表示される
    const pagination = getByTestId('PRP-01-01-B-2');
    expect(pagination).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-1-2
   * case: ページ情報の計算表示
   * test_method: 3ページ目、50件、10件/ページでレンダリングする
   * expected: PRP-01-01-B-1で21/50件と正しく表示される
   */
  it('現在のページとトータルカウントが正しく表示される', async () => {
    const { getByTestId, getByText } = render(<Pagination {...defaultProps} currentPage={3} totalCount={50} pageSize={10} />);

    // 3ページ目の開始位置は21（(3-1) * 10 + 1）
    const countElement = getByTestId('PRP-01-01-B-1');
    expect(countElement).toBeInTheDocument();
    expect(getByText('21/50件')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-2-2
   * case: 総ページ数の計算確認
   * test_method: 25件、10件/ページでレンダリングする
   * expected: PRP-01-01-B-2で3ページ分のボタンが表示される
   */
  it('総ページ数が正しく計算される', async () => {
    const { container } = render(<Pagination {...defaultProps} totalCount={25} pageSize={10} />);

    // ページネーション（PRP-01-01-B-2）内のボタンを確認
    const pagination = container.querySelector('[data-testid="PRP-01-01-B-2"]');
    expect(pagination).toBeInTheDocument();

    // 25件÷10 = 3ページ（切り上げ）
    const paginationButtons = container.querySelectorAll('.MuiPaginationItem-root');
    const numberButtons = Array.from(paginationButtons).filter((button) => button.textContent?.match(/^\d+$/));
    expect(numberButtons.length).toBe(3);
  });

  /**
   * case_id: PRP-01-01-B-2-3
   * case: ページ変更クリックイベント
   * test_method: Datagridの機能でページ切り替える動作を確認
   * expected: onPageChange関数が正しいページ番号で呼び出される
   */
  it('ページ変更時にonPageChangeが呼び出される', async () => {
    const mockOnPageChange = vi.fn();
    const { container } = render(
      <Pagination {...defaultProps} totalCount={50} pageSize={10} onPageChange={mockOnPageChange} />
    );

    // ページネーション（PRP-01-01-B-2）から2ページボタンを探してクリック
    const pagination = container.querySelector('[data-testid="PRP-01-01-B-2"]');
    expect(pagination).toBeInTheDocument();

    const page2Button = Array.from(container.querySelectorAll('.MuiPaginationItem-root')).find(
      (button) => button.textContent === '2' && !button.hasAttribute('aria-current')
    ) as HTMLElement;

    if (page2Button) {
      page2Button.click();
      expect(mockOnPageChange).toHaveBeenCalledWith(2);
    }
  });

  /**
   * case_id: PRP-01-01-B-1-3
   * case: 1ページ目の件数表示確認
   * test_method: 1ページ目、15件、5件/ページでレンダリング
   * expected: PRP-01-01-B-1で1/15件と表示される
   */
  it('1ページ目の場合に正しく表示される', async () => {
    const { container } = render(<Pagination {...defaultProps} currentPage={1} totalCount={15} pageSize={5} />);

    const countElement = container.querySelector('[data-testid="PRP-01-01-B-1"]');
    expect(countElement).toBeInTheDocument();
    expect(container.textContent).toContain('1/15件');
  });

  /**
   * case_id: PRP-01-01-B-1-4
   * case: 最後のページの件数表示確認
   * test_method: 3ページ目、15件、5件/ページでレンダリング
   * expected: PRP-01-01-B-1で11/15件と表示される
   */
  it('最後のページの場合に正しく表示される', async () => {
    const { container } = render(<Pagination {...defaultProps} currentPage={3} totalCount={15} pageSize={5} />);

    // 3ページ目の開始位置は11（(3-1) * 5 + 1）
    const countElement = container.querySelector('[data-testid="PRP-01-01-B-1"]');
    expect(countElement).toBeInTheDocument();
    expect(container.textContent).toContain('11/15件');
  });

  /**
   * case_id: PRP-01-01-B-1-5
   * case: 1件のみの場合の表示確認
   * test_method: 1件、10件/ページでレンダリング
   * expected: PRP-01-01-B-1とPRP-01-01-B-2が正しく表示される
   */
  it('1件のみの場合に正しく表示される', async () => {
    const { container } = render(<Pagination {...defaultProps} currentPage={1} totalCount={1} pageSize={10} />);

    const countElement = container.querySelector('[data-testid="PRP-01-01-B-1"]');
    expect(countElement).toBeInTheDocument();
    expect(container.textContent).toContain('1/1件');

    // 1ページしかないので、ページネーションボタンは1つのみ
    const pagination = container.querySelector('[data-testid="PRP-01-01-B-2"]');
    expect(pagination).toBeInTheDocument();
    const numberButtons = Array.from(container.querySelectorAll('.MuiPaginationItem-root')).filter((button) =>
      button.textContent?.match(/^\d+$/)
    );
    expect(numberButtons.length).toBe(1);
  });

  /**
   * case_id: PRP-01-01-B-1-6
   * case: 0件の場合の表示確認
   * test_method: 0件でレンダリング
   * expected: PRP-01-01-B-1で1/0件と表示され、PRP-01-01-B-2が表示される
   */
  it('0件の場合に正しく表示される', async () => {
    const { container } = render(<Pagination {...defaultProps} currentPage={1} totalCount={0} pageSize={10} />);

    const countElement = container.querySelector('[data-testid="PRP-01-01-B-1"]');
    expect(countElement).toBeInTheDocument();
    expect(container.textContent).toContain('1/0件');

    // 0件の場合でも1ページは表示される
    const pagination = container.querySelector('[data-testid="PRP-01-01-B-2"]');
    expect(pagination).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-1-7
   * case: 異なるページサイズでの計算確認
   * test_method: 2ページ目、100件、25件/ページでレンダリング
   * expected: PRP-01-01-B-1で26/100件、PRP-01-01-B-2で4ページ分表示される
   */
  it('異なるページサイズでの計算が正しい', async () => {
    const { container } = render(<Pagination {...defaultProps} currentPage={2} totalCount={100} pageSize={25} />);

    // 2ページ目の開始位置は26（(2-1) * 25 + 1）
    const countElement = container.querySelector('[data-testid="PRP-01-01-B-1"]');
    expect(countElement).toBeInTheDocument();
    expect(container.textContent).toContain('26/100件');

    // 100件÷25 = 4ページ
    const pagination = container.querySelector('[data-testid="PRP-01-01-B-2"]');
    expect(pagination).toBeInTheDocument();
    const numberButtons = Array.from(container.querySelectorAll('.MuiPaginationItem-root')).filter((button) =>
      button.textContent?.match(/^\d+$/)
    );
    expect(numberButtons.length).toBe(4);
  });
});
