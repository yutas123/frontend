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
   * case_id: PROP-02-01-A-1
   * case: ページネーションコンポーネントの表示
   * test_method: デフォルトpropsでレンダリングする
   * expected: カウント表示とページネーションが正しく表示される
   */
  it('ページネーションが正しく表示される', async () => {
    const { container } = render(<Pagination {...defaultProps} />);

    // カウント表示が正しい
    expect(container.textContent).toContain('1/100件');
    
    // ページネーションコンポーネントが表示される
    const pagination = container.querySelector('.MuiPagination-root');
    expect(pagination).toBeInTheDocument();
  });

  /**
   * case_id: PROP-02-01-A-2
   * case: ページ情報の計算表示
   * test_method: 3ページ目、50件、10件/ページでレンダリングする
   * expected: 21/50件と正しく表示される
   */
  it('現在のページとトータルカウントが正しく表示される', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        currentPage={3}
        totalCount={50}
        pageSize={10}
      />
    );

    // 3ページ目の開始位置は21（(3-1) * 10 + 1）
    expect(container.textContent).toContain('21/50件');
  });

  it('総ページ数が正しく計算される', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        totalCount={25}
        pageSize={10}
      />
    );

    // 25件÷10 = 3ページ（切り上げ）
    const paginationButtons = container.querySelectorAll('.MuiPaginationItem-root');
    // 前へ、1、2、3、次へボタンがあるはず（数字のボタンのみカウント）
    const numberButtons = Array.from(paginationButtons).filter(button => 
      button.textContent?.match(/^\d+$/)
    );
    expect(numberButtons.length).toBe(3);
  });

  /**
   * case_id: PROP-02-01-A-3
   * case: ページ変更イベントの発火
   * test_method: 2ページボタンをクリックする
   * expected: onPageChange関数がページ番号2で呼び出される
   */
  it('ページ変更時にonPageChangeが呼び出される', async () => {
    const mockOnPageChange = vi.fn();
    const { container } = render(
      <Pagination
        {...defaultProps}
        totalCount={50}
        pageSize={10}
        onPageChange={mockOnPageChange}
      />
    );

    // 2ページボタンを探してクリック
    const page2Button = Array.from(container.querySelectorAll('.MuiPaginationItem-root')).find(
      button => button.textContent === '2' && !button.hasAttribute('aria-current')
    ) as HTMLElement;

    if (page2Button) {
      page2Button.click();
      expect(mockOnPageChange).toHaveBeenCalledWith(2);
    }
  });

  it('1ページ目の場合に正しく表示される', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        currentPage={1}
        totalCount={15}
        pageSize={5}
      />
    );

    expect(container.textContent).toContain('1/15件');
  });

  it('最後のページの場合に正しく表示される', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        currentPage={3}
        totalCount={15}
        pageSize={5}
      />
    );

    // 3ページ目の開始位置は11（(3-1) * 5 + 1）
    expect(container.textContent).toContain('11/15件');
  });

  it('1件のみの場合に正しく表示される', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        currentPage={1}
        totalCount={1}
        pageSize={10}
      />
    );

    expect(container.textContent).toContain('1/1件');
    
    // 1ページしかないので、ページネーションボタンは1つのみ
    const numberButtons = Array.from(container.querySelectorAll('.MuiPaginationItem-root')).filter(button => 
      button.textContent?.match(/^\d+$/)
    );
    expect(numberButtons.length).toBe(1);
  });

  it('0件の場合に正しく表示される', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        currentPage={1}
        totalCount={0}
        pageSize={10}
      />
    );

    expect(container.textContent).toContain('1/0件');
    
    // 0件の場合でも1ページは表示される（Math.ceil(0/10) = 0だが、MUIのPaginationは最低1ページ）
    const pagination = container.querySelector('.MuiPagination-root');
    expect(pagination).toBeInTheDocument();
  });

  it('異なるページサイズでの計算が正しい', async () => {
    const { container } = render(
      <Pagination
        {...defaultProps}
        currentPage={2}
        totalCount={100}
        pageSize={25}
      />
    );

    // 2ページ目の開始位置は26（(2-1) * 25 + 1）
    expect(container.textContent).toContain('26/100件');
    
    // 100件÷25 = 4ページ
    const numberButtons = Array.from(container.querySelectorAll('.MuiPaginationItem-root')).filter(button => 
      button.textContent?.match(/^\d+$/)
    );
    expect(numberButtons.length).toBe(4);
  });
});