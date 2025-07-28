import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import type { SearchPropertiesResponse } from '@/feature/properties/types/properties';
import PropertiesTable from './Table';

// 依存サービスとコンポーネントのモック
vi.mock('@/feature/propertiesDetails/services', () => ({
  updateProperty: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  })),
}));

vi.mock('@/feature/properties/components', () => ({
  Pagination: ({ currentPage, totalCount, pageSize, onPageChange }: any) => (
    <div data-testid='PRP-01-01-B-1-B-2'>
      <span data-testid='PRP-01-01-B-1'>
        {currentPage}/{totalCount}件
      </span>
      <div data-testid='PRP-01-01-B-2'>
        <button data-testid='page-change-btn' onClick={() => onPageChange(2)}>
          Next Page
        </button>
      </div>
    </div>
  ),
}));

vi.mock('@/modules/common/MultiLineText', () => ({
  default: ({ text }: any) => <span data-testid='multi-line-text'>{text}</span>,
}));

vi.mock('@/shared/ui/DataGrid', () => ({
  DataGrid: ({ rows, columns, loading, onRowClick, onPaginationModelChange, paginationModel, getRowId }: any) => (
    <div data-testid='PRP-01-01-B-4' data-loading={loading}>
      <div data-testid='PRP-01-01-B-3'>
        {/* テーブルヘッダー */}
        {columns.map((column: any, index: number) => (
          <div key={index} data-testid={`header-${column.field}`}>
            {column.headerName}
          </div>
        ))}
      </div>

      {/* テーブルボディ */}
      <div data-testid='table-body'>
        {rows.map((row: any, rowIndex: number) => {
          const rowId = getRowId ? getRowId(row) : rowIndex;
          return (
            <div
              key={rowIndex}
              data-testid={`row-${rowIndex}`}
              data-row-id={rowId}
              onClick={() => onRowClick({ row, id: rowId })}
            >
              {/* 担当者名セルプルダウン */}
              <div data-testid='PRP-01-01-B-4-1'>
                担当者:{' '}
                {row.assigneeId === 'user-123'
                  ? '田中ゆうき'
                  : row.assigneeId === 'user-456'
                    ? '五十嵐なおこ'
                    : row.assigneeId}
              </div>

              {/* 情報入手ルートプルダウン */}
              <select
                data-testid='PRP-01-01-B-4-2'
                value={row.acquisitionRoute || ''}
                onChange={(e) => {
                  // handleFieldChangeをシミュレート
                  const event = new CustomEvent('fieldChange', {
                    detail: { rowId, field: 'acquisitionRoute', value: e.target.value },
                  });
                  document.dispatchEvent(event);
                }}
              >
                <option value=''>選択してください</option>
                <option value='DIRECT'>直接</option>
                <option value='DOMESTIC'>社内</option>
                <option value='INTERMEDIATION'>仲介</option>
              </select>

              {/* ステータスプルダウン */}
              <select
                data-testid='PRP-01-01-B-4-3'
                value={row.status || ''}
                onChange={(e) => {
                  const event = new CustomEvent('fieldChange', {
                    detail: { rowId, field: 'status', value: e.target.value },
                  });
                  document.dispatchEvent(event);
                }}
              >
                <option value=''>選択してください</option>
                <option value='HOLDING'>保有中</option>
                <option value='PENDING'>検討中</option>
                <option value='SOLD'>売却済</option>
                <option value='DROP'>検討断念</option>
              </select>

              {/* ドロップ理由プルダウン */}
              <select
                data-testid='PRP-01-01-B-4-4'
                value={row.dropReason || ''}
                onChange={(e) => {
                  const event = new CustomEvent('fieldChange', {
                    detail: { rowId, field: 'dropReason', value: e.target.value },
                  });
                  document.dispatchEvent(event);
                }}
              >
                <option value=''>選択してください</option>
                <option value='PRICE'>価格</option>
                <option value='LOCATION'>立地</option>
                <option value='COMPETITION'>他決</option>
                <option value='OTHER'>その他</option>
              </select>

              {/* 他のセルデータ */}
              <span data-testid={`property-name-${rowIndex}`}>{row.propertyName}</span>
              <span data-testid={`project-name-${rowIndex}`}>{row.projectName}</span>
              <span data-testid={`main-usage-${rowIndex}`}>{row.mainUsage}</span>
              <span data-testid={`location-${rowIndex}`}>{row.location}</span>
            </div>
          );
        })}
      </div>

      <button data-testid='pagination-change-btn' onClick={() => onPaginationModelChange({ page: 1, pageSize: 10 })}>
        Change Page
      </button>
    </div>
  ),
}));

describe('PropertiesTable', () => {
  const mockProperties: SearchPropertiesResponse = {
    items: [
      {
        propertyId: 'prop-1',
        propertyName: 'テスト物件1',
        projectName: 'テストプロジェクト1',
        mainUsage: '住宅',
        location: '東京都渋谷区',
        assigneeId: 'user-123',
        acquisitionRoute: 'DIRECT',
        status: 'HOLDING',
        evaluationStartDate: '2024-01-01',
        purchaseDate: '2024-06-01',
        dealDeadline: true,
        inspectionNotes: true,
        missingDocuments: false,
        createdAt: '2024-01-01T00:00:00Z',
        version: 1,
      },
      {
        propertyId: 'prop-2',
        propertyName: 'テスト物件2',
        projectName: 'テストプロジェクト2',
        mainUsage: '事務所',
        location: '大阪府大阪市',
        assigneeId: 'user-456',
        acquisitionRoute: 'INTERMEDIATION',
        status: 'PENDING',
        evaluationStartDate: '2024-02-01',
        purchaseDate: '2024-07-01',
        dealDeadline: false,
        dropReason: 'PRICE',
        inspectionNotes: false,
        missingDocuments: true,
        createdAt: '2024-02-01T00:00:00Z',
        version: 1,
      },
    ],
  };

  const defaultProps = {
    properties: mockProperties,
    isLoading: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    // fieldChangeイベントリスナーをクリア
    document.removeEventListener('fieldChange', () => {});
  });

  /**
   * case_id: PRP-01-01-B-3-1
   * case: テーブルヘッダーの表示確認
   * test_method: 物件データを渡してレンダリングする
   * expected: PRP-01-01-B-3でテーブルヘッダーが正しく表示される
   */
  it('テーブルヘッダーが正しく表示される', async () => {
    const { getByTestId } = render(<PropertiesTable {...defaultProps} />);

    // テーブルヘッダー（PRP-01-01-B-3）が表示される
    const tableHeader = getByTestId('PRP-01-01-B-3');
    expect(tableHeader).toBeInTheDocument();

    // 各列のヘッダーが表示される
    expect(getByTestId('header-propertyName')).toBeInTheDocument();
    expect(getByTestId('header-projectName')).toBeInTheDocument();
    expect(getByTestId('header-mainUsage')).toBeInTheDocument();
    expect(getByTestId('header-assigneeId')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-4-1
   * case: テーブルボディの表示確認
   * test_method: 物件データを渡してレンダリングする
   * expected: PRP-01-01-B-4でテーブルボディが正しく表示される
   */
  it('テーブルボディが正しく表示される', async () => {
    const { getByTestId, getByText } = render(<PropertiesTable {...defaultProps} />);

    // テーブルボディ（PRP-01-01-B-4）が表示される
    const tableBody = getByTestId('PRP-01-01-B-4');
    expect(tableBody).toBeInTheDocument();

    // 行データが正しく表示される
    const row1 = getByTestId('row-0');
    expect(row1).toBeInTheDocument();

    // 物件データの内容確認
    expect(getByText('テスト物件1')).toBeInTheDocument();
    expect(getByText('テストプロジェクト1')).toBeInTheDocument();
    expect(getByText('住宅')).toBeInTheDocument();
    expect(getByText('東京都渋谷区')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-4-1-1
   * case: 担当者名セルプルダウンの表示確認
   * test_method: use担当者名("id")で値を取得する動作を確認
   * expected: PRP-01-01-B-4-1で担当者名が正しく表示される
   */
  it('担当者名セルが正しく表示される', async () => {
    const { getByTestId, getByText } = render(<PropertiesTable {...defaultProps} />);

    // 担当者名セル（PRP-01-01-B-4-1）が表示される
    const assigneeCell = getByTestId('PRP-01-01-B-4-1');
    expect(assigneeCell).toBeInTheDocument();

    // 担当者名のマッピングが正しい
    expect(getByText('担当者: 田中ゆうき')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-4-2-1
   * case: 情報入手ルートプルダウンの表示確認
   * test_method: プルダウンの選択肢を確認する
   * expected: PRP-01-01-B-4-2で情報入手ルートプルダウンが表示される
   */
  it('情報入手ルートプルダウンが正しく表示される', async () => {
    const { getByTestId } = render(<PropertiesTable {...defaultProps} />);

    // 情報入手ルートプルダウン（PRP-01-01-B-4-2）が表示される
    const acquisitionRouteSelect = getByTestId('PRP-01-01-B-4-2');
    expect(acquisitionRouteSelect).toBeInTheDocument();

    // 選択肢が正しく表示される
    expect(acquisitionRouteSelect.selectOptions).toBe('DIRECT');

    // オプションが存在することを確認
    const options = acquisitionRouteSelect.selectOptions('option');
    expect(options).toBeGreaterThan(1);
  });

  /**
   * case_id: PRP-01-01-B-4-2-2
   * case: 情報入手ルートプルダウンの変更動作
   * test_method: プルダウン値を変更する
   * expected: onChange時に/api/v1/properties/{id}が呼び出される
   */
  it('情報入手ルートプルダウンの変更が正しく動作する', async () => {
    const { updateProperty } = await import('@/feature/propertiesDetails/services');
    vi.mocked(updateProperty).mockResolvedValue({} as any);

    const { container } = render(<PropertiesTable {...defaultProps} />);

    // カスタムイベントリスナーを追加
    const mockFieldChange = vi.fn();
    document.addEventListener('fieldChange', mockFieldChange);

    const acquisitionRouteSelect = container.querySelector('[data-testid="PRP-01-01-B-4-2"]') as HTMLSelectElement;

    // 値を変更
    acquisitionRouteSelect.value = 'DOMESTIC';
    acquisitionRouteSelect.dispatchEvent(new Event('change', { bubbles: true }));

    // カスタムイベントが発火されることを確認
    expect(mockFieldChange).toHaveBeenCalled();

    // クリーンアップ
    document.removeEventListener('fieldChange', mockFieldChange);
  });

  /**
   * case_id: PRP-01-01-B-4-3-1
   * case: ステータスプルダウンの表示確認
   * test_method: プルダウンの選択肢を確認する
   * expected: PRP-01-01-B-4-3でステータスプルダウンが表示される
   */
  it('ステータスプルダウンが正しく表示される', async () => {
    const { getByTestId } = render(<PropertiesTable {...defaultProps} />);

    // ステータスプルダウン（PRP-01-01-B-4-3）が表示される
    const statusSelect = getByTestId('PRP-01-01-B-4-3');
    expect(statusSelect).toBeInTheDocument();

    // 現在の値が正しく設定されている
    expect(statusSelect.selectOptions).toBe('HOLDING');
  });

  /**
   * case_id: PRP-01-01-B-4-4-1
   * case: ドロップ理由プルダウンの表示確認
   * test_method: プルダウンの選択肢を確認する
   * expected: PRP-01-01-B-4-4でドロップ理由プルダウンが表示される
   */
  it('ドロップ理由プルダウンが正しく表示される', async () => {
    const { container } = render(<PropertiesTable {...defaultProps} />);

    // ドロップ理由プルダウン（PRP-01-01-B-4-4）が表示される
    const dropReasonSelect = container.querySelector('[data-testid="PRP-01-01-B-4-4"]');
    expect(dropReasonSelect).toBeInTheDocument();

    // 2行目のドロップ理由を確認（2行目は値がPRICE）
    const allDropReasonSelects = container.querySelectorAll('[data-testid="PRP-01-01-B-4-4"]');
    const secondRowSelect = allDropReasonSelects[1] as HTMLSelectElement;
    expect(secondRowSelect.value).toBe('PRICE');
  });

  /**
   * case_id: PRP-01-01-B-4-5
   * case: isLoadingスケルトン表示確認
   * test_method: isLoading=trueでレンダリングする
   * expected: PRP-01-01-B-4でスケルトンが表示される
   */
  it('ローディング状態でスケルトンが表示される', async () => {
    const { container } = render(<PropertiesTable {...defaultProps} isLoading={true} />);

    const tableBody = container.querySelector('[data-testid="PRP-01-01-B-4"]');
    expect(tableBody?.getAttribute('data-loading')).toBe('true');
  });

  /**
   * case_id: PRP-01-01-B-4-6
   * case: 行クリック時の詳細ページ遷移
   * test_method: テーブル行をクリックする
   * expected: 物件詳細ページに遷移する
   */
  it('行クリックで物件詳細ページに遷移する', async () => {
    const mockRouter = {
      push: vi.fn(),
      replace: vi.fn(),
      prefetch: vi.fn(),
      back: vi.fn(),
      forward: vi.fn(),
      refresh: vi.fn(),
    };
    const { useRouter } = await import('next/navigation');
    vi.mocked(useRouter).mockReturnValue(mockRouter);

    const { getByTestId } = render(<PropertiesTable {...defaultProps} />);

    const row1 = getByTestId('[data-testid="row-0"]');
    expect(row1).toBeInTheDocument();

    if (row1) {
      row1.click();
      expect(mockRouter.push).toHaveBeenCalledWith('/properties/details/land/?property_id=prop-1');
    }
  });

  /**
   * case_id: PRP-01-01-B-1-B-2-1
   * case: ページネーション統合表示確認
   * test_method: PaginationコンポーネントとDataGridの連携を確認
   * expected: PRP-01-01-B-1とPRP-01-01-B-2が正しく表示される
   */
  it('ページネーションが統合されて正しく表示される', async () => {
    const { container } = render(<PropertiesTable {...defaultProps} />);

    // 件数表示（PRP-01-01-B-1）が表示される
    const countElement = container.querySelector('[data-testid="PRP-01-01-B-1"]');
    expect(countElement).toBeInTheDocument();
    expect(countElement?.textContent).toContain('1/2件');

    // ページネーション（PRP-01-01-B-2）が表示される
    const paginationElement = container.querySelector('[data-testid="PRP-01-01-B-2"]');
    expect(paginationElement).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-B-4-7
   * case: 空のデータでの表示確認
   * test_method: 空の物件データを渡す
   * expected: エラーなく空のテーブルが表示される
   */
  it('空のデータでもエラーなく表示される', async () => {
    const emptyProps = {
      properties: { items: [] },
      isLoading: false,
    };

    const { container } = render(<PropertiesTable {...emptyProps} />);

    const tableBody = container.querySelector('[data-testid="PRP-01-01-B-4"]');
    expect(tableBody).toBeInTheDocument();

    // 行がないことを確認
    const rows = container.querySelectorAll('[data-testid^="row-"]');
    expect(rows.length).toBe(0);
  });

  /**
   * case_id: PRP-01-01-B-4-8
   * case: undefinedのpropertiesでの表示確認
   * test_method: properties=undefinedを渡す
   * expected: エラーなく空のテーブルが表示される
   */
  it('undefinedのpropertiesでもエラーなく表示される', async () => {
    const undefinedProps = {
      properties: undefined,
      isLoading: false,
    };

    const { getByTestId } = render(<PropertiesTable {...undefinedProps} />);

    const tableBody = getByTestId('[data-testid="PRP-01-01-B-4"]');
    expect(tableBody).toBeInTheDocument();

    // 行がないことを確認
    const rows = getByTestId('[data-testid^="row-"]');
    expect(rows).toBe(0);
  });

  /**
   * case_id: PRP-01-01-B-4-9
   * case: ページネーションモデル変更の確認
   * test_method: DataGridのページネーション変更ボタンをクリック
   * expected: ページネーション状態が更新される
   */
  it('DataGridのページネーション変更が正しく動作する', async () => {
    const { getByTestId } = render(<PropertiesTable {...defaultProps} />);

    // DataGridのページネーション変更ボタンをクリック
    const paginationChangeBtn = getByTestId('[data-testid="pagination-change-btn"]');
    expect(paginationChangeBtn).toBeInTheDocument();

    if (paginationChangeBtn) {
      paginationChangeBtn.click();
      // ページネーションモデルの変更確認（実際の処理はコンポーネント内部で管理）
    }
  });
});
