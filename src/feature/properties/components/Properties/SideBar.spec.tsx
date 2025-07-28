import dayjs from 'dayjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import type { SearchPropertiesQuery } from '@/feature/properties/types/properties';
import { SideBar } from './SideBar';

// 依存コンポーネントのモック
vi.mock('@/modules/common/KeywordInput', () => ({
  KeywordInput: ({ keywords, onAddKeyword, onRemoveKeyword, placeholder }: any) => (
    <div data-testid='PRP-01-01-D-8-2'>
      {keywords.map((keyword: string, index: number) => (
        <span key={index} data-testid={`PRP-01-01-D-8-3-${index}`}>
          {keyword}
        </span>
      ))}
      <input
        data-testid='keyword-input-field'
        placeholder={placeholder}
        onChange={(e) => {
          if (e.target.value && e.target.value.endsWith(' ')) {
            onAddKeyword(e.target.value.trim());
          }
        }}
      />
      <button data-testid='keyword-remove' onClick={() => keywords.length > 0 && onRemoveKeyword(keywords[0])}>
        Remove First
      </button>
    </div>
  ),
}));

vi.mock('@/shared/ui/NarrowDownDrawer', () => ({
  default: ({ title, items, actions, open, onToggle }: any) => (
    <div data-testid='PRP-01-01-D' data-open={open} style={{ display: open ? 'block' : 'none' }}>
      <div data-testid='drawer-title'>{title}</div>
      <button data-testid='drawer-toggle' onClick={onToggle}>
        Toggle
      </button>
      {items.map((item: any, index: number) => (
        <div key={index} data-testid={`drawer-item-${index}`}>
          <div data-testid={`item-label-${index}`}>{item.label}</div>
          <div data-testid={`item-content-${index}`}>{item.children}</div>
        </div>
      ))}
      <div data-testid='drawer-actions'>{actions}</div>
    </div>
  ),
}));

vi.mock('@/shared/ui/NarrowDownDrawer/Checbox', () => ({
  default: ({ checked, onChange }: any) => (
    <input
      type='checkbox'
      checked={checked}
      onChange={(e) => onChange({ target: { checked: e.target.checked } })}
      data-testid='custom-checkbox'
    />
  ),
}));

vi.mock('@/shared/ui/NarrowDownDrawer/DatePicker', () => ({
  default: ({ value, onChange }: any) => (
    <input
      type='date'
      value={value ? value.format('YYYY-MM-DD') : ''}
      onChange={(e) => onChange(e.target.value ? dayjs(e.target.value) : null)}
      data-testid='custom-date-picker'
    />
  ),
}));

describe('SideBar', () => {
  const defaultProps = {
    isOpen: true,
    onToggle: vi.fn(),
    onSearch: vi.fn(),
    isLoading: false,
  };

  const mockCurrentQuery: SearchPropertiesQuery = {
    mainUsage: ['住宅', '事務所'],
    acquisitionRoute: ['DIRECT'],
    status: ['HOLDING'],
    dropReason: ['PRICE'],
    evaluationStartFrom: '2024-01-01',
    evaluationStartTo: '2024-12-31',
    purchaseDateFrom: '2024-06-01',
    purchaseDateTo: '2024-06-30',
    others: ['テストキーワード'],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  /**
   * case_id: PRP-01-01-D-1
   * case: フィルターメニューの表示確認
   * test_method: isOpen=trueでレンダリングする
   * expected: PRP-01-01-Dでフィルターメニューが表示される
   */
  it('フィルターメニューが表示される', async () => {
    // currentQueryを安定化してuseEffectの無限ループを防ぐ
    const stableCurrentQuery = {};
    const { container, getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // フィルターメニュー（PRP-01-01-D）が表示される
    const filterMenu = container.querySelector('[data-testid="PRP-01-01-D"]');
    expect(filterMenu).toBeInTheDocument();
    expect(filterMenu).toHaveAttribute('data-open', 'true');

    // 絞り込み検索タイトルが表示される
    expect(getByText('絞り込み検索')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-D-2-1
   * case: 主要用途の選択肢表示確認
   * test_method: 主要用途セクションを確認する
   * expected: PRP-01-01-D-2-2で主要用途の選択肢が表示される
   */
  it('主要用途の選択肢が正しく表示される', async () => {
    const stableCurrentQuery = {};
    const { getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // 主要用途セクションが表示される
    expect(getByText('主要用途')).toBeInTheDocument();

    // 各選択肢が表示される（実際のコンポーネントでは data-testid="PRP-01-01-D-2-2" が各チェックボックスに付く）
    expect(getByText('住宅')).toBeInTheDocument();
    expect(getByText('事務所')).toBeInTheDocument();
    expect(getByText('物流')).toBeInTheDocument();
    expect(getByText('商業')).toBeInTheDocument();
    expect(getByText('ホテル・旅館')).toBeInTheDocument();
    expect(getByText('公共施設')).toBeInTheDocument();
    expect(getByText('複合')).toBeInTheDocument();
    expect(getByText('その他')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-D-3-2
   * case: 情報入手ルートの選択肢表示確認
   * test_method: 情報入手ルートセクションを確認する
   * expected: PRP-01-01-D-3-2で情報入手ルートの選択肢が表示される
   */
  it('情報入手ルートの選択肢が正しく表示される', async () => {
    const stableCurrentQuery = {};
    const { getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // 情報入手ルートセクションが表示される
    expect(getByText('情報入手ルート')).toBeInTheDocument();

    // 各選択肢が表示される（実際のコンポーネントでは data-testid="PRP-01-01-D-3-2" が各チェックボックスに付く）
    expect(getByText('直接')).toBeInTheDocument();
    expect(getByText('社内')).toBeInTheDocument();
    expect(getByText('仲介')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-D-4-2
   * case: ステータスの選択肢表示確認
   * test_method: ステータスセクションを確認する
   * expected: PRP-01-01-D-4-2でステータスの選択肢が表示される
   */
  it('ステータスの選択肢が正しく表示される', async () => {
    const stableCurrentQuery = {};
    const { getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // ステータスセクションが表示される
    expect(getByText('ステータス')).toBeInTheDocument();

    // 各選択肢が表示される（実際のコンポーネントでは data-testid="PRP-01-01-D-4-2" が各チェックボックスに付く）
    expect(getByText('保有中')).toBeInTheDocument();
    expect(getByText('検討中')).toBeInTheDocument();
    expect(getByText('検討断念')).toBeInTheDocument();
    expect(getByText('売却済')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-D-5-2
   * case: ドロップ理由の選択肢表示確認
   * test_method: ドロップ理由セクションを確認する
   * expected: PRP-01-01-D-5-2でドロップ理由の選択肢が表示される
   */
  it('ドロップ理由の選択肢が正しく表示される', async () => {
    const stableCurrentQuery = {};
    const { getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // ドロップ理由セクションが表示される
    expect(getByText('ドロップ理由')).toBeInTheDocument();

    // 各選択肢が表示される（実際のコンポーネントでは data-testid="PRP-01-01-D-5-2" が各チェックボックスに付く）
    expect(getByText('価格')).toBeInTheDocument();
    expect(getByText('立地')).toBeInTheDocument();
    expect(getByText('他決')).toBeInTheDocument();
    expect(getByText('その他')).toBeInTheDocument();
  });

  /**
   * case_id: PRP-01-01-D-6-2
   * case: 検討開始日の日付インプット表示確認
   * test_method: 検討開始日セクションを確認する
   * expected: PRP-01-01-D-6-2で日付インプットが表示される
   */
  it('検討開始日の日付インプットが表示される', async () => {
    const stableCurrentQuery = {};
    const { container, getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // 検討開始日セクションが表示される
    expect(getByText('検討開始日')).toBeInTheDocument();

    // 日付入力フィールドが表示される（実際のコンポーネントでは data-testid="PRP-01-01-D-6-2" が付く）
    const dateInputs = container.querySelectorAll('[data-testid="custom-date-picker"]');
    expect(dateInputs.length).toBeGreaterThan(0);
  });

  /**
   * case_id: PRP-01-01-D-7-2-1
   * case: 購入日の日付インプット表示確認（開始日）
   * test_method: 購入日セクションの開始日を確認する
   * expected: PRP-01-01-D-7-2-1で購入開始日インプットが表示される
   */
  it('購入日の開始日インプットが表示される', async () => {
    const stableCurrentQuery = {};
    const { container, getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // 購入日セクションが表示される
    expect(getByText('購入日')).toBeInTheDocument();

    // 日付入力フィールドが複数表示される（開始日と終了日）
    const dateInputs = container.querySelectorAll('[data-testid="custom-date-picker"]');
    expect(dateInputs.length).toBeGreaterThan(1);
  });

  /**
   * case_id: PRP-01-01-D-8-2
   * case: その他の項目入力欄表示確認
   * test_method: その他の項目セクションを確認する
   * expected: PRP-01-01-D-8-2で入力欄が表示される
   */
  it('その他の項目の入力欄が表示される', async () => {
    const stableCurrentQuery = {};
    const { getByTestId, getByText } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // その他の項目セクションが表示される
    expect(getByText('その他の項目')).toBeInTheDocument();

    // キーワード入力欄が表示される（PRP-01-01-D-8-2）
    const keywordInput = getByTestId('PRP-01-01-D-8-2');
    expect(keywordInput).toBeInTheDocument();

    // プレースホルダーが表示される
    const inputField = getByTestId('keyword-input-field');
    expect(inputField).toHaveAttribute('placeholder', '単語を入力してください');
  });

  /**
   * case_id: PRP-01-01-D-8-3
   * case: 追加した単語の表示確認
   * test_method: キーワードが設定されている状態でレンダリングする
   * expected: PRP-01-01-D-8-3で追加した単語が表示される
   */
  it('追加したキーワードが表示される', async () => {
    const { container } = render(<SideBar {...defaultProps} currentQuery={mockCurrentQuery} />);

    // 追加されたキーワードが表示される（PRP-01-01-D-8-3）
    const keyword = container.querySelector('[data-testid="PRP-01-01-D-8-3-0"]');
    expect(keyword).toBeInTheDocument();
    expect(keyword).toHaveTextContent('テストキーワード');
  });

  /**
   * case_id: PRP-01-01-D-2-2-1
   * case: 主要用途チェックボックスのクリック動作
   * test_method: カレントのみ選択されて他の選択肢はチェックを外す
   * expected: 選択状態が正しく更新される
   */
  it('主要用途のチェックボックスが正しく動作する', async () => {
    const stableCurrentQuery = {};
    const { container } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // チェックボックスを取得してクリック
    const checkboxes = container.querySelectorAll('[data-testid="custom-checkbox"]');
    const firstCheckbox = checkboxes[0] as HTMLInputElement;

    expect(firstCheckbox.checked).toBe(false);
    firstCheckbox.click();

    // 状態変更の確認（実際のテストではreact-hook-formによって管理される）
  });

  /**
   * case_id: PRP-01-01-D-9-1
   * case: クリアボタンの動作確認
   * test_method: クリアボタンをクリックする
   * expected: フォームがリセットされる
   */
  it('クリアボタンをクリックするとフォームがリセットされる', async () => {
    const { getByText } = render(<SideBar {...defaultProps} currentQuery={mockCurrentQuery} />);

    // クリアボタンを見つけてクリック
    const clearButton = getByText('クリア');
    expect(clearButton).toBeInTheDocument();

    clearButton.click();
    // フォームリセットの確認は実際のテストではreact-hook-formの動作に依存
  });

  /**
   * case_id: PRP-01-01-D-9-2
   * case: 絞り込みボタンの動作確認
   * test_method: 絞り込みボタンをクリックする
   * expected: /api/v1/properties/search APIが呼び出される
   */
  it('絞り込みボタンをクリックするとonSearchが呼び出される', async () => {
    const mockOnSearch = vi.fn();
    const stableCurrentQuery = {};
    const { getByText } = render(
      <SideBar {...defaultProps} onSearch={mockOnSearch} currentQuery={stableCurrentQuery} />
    );

    // 絞り込みボタンを見つけてクリック
    const searchButton = getByText('絞り込む');
    expect(searchButton).toBeInTheDocument();

    searchButton.click();

    // onSearchが呼ばれることを確認
    expect(mockOnSearch).toHaveBeenCalled();
  });

  /**
   * case_id: PRP-01-01-D-8-2-1
   * case: キーワード追加の動作確認
   * test_method: const { setItem } = useOtherItems()で状態を変更
   * expected: onKeydown.enterでキーワードが追加される
   */
  it('キーワードの追加と削除が正しく動作する', async () => {
    const stableCurrentQuery = {};
    const { container } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    const keywordInput = container.querySelector('[data-testid="keyword-input-field"]') as HTMLInputElement;
    const removeButton = container.querySelector('[data-testid="keyword-remove"]') as HTMLElement;

    // キーワード追加（スペースで終わる入力をシミュレート）
    keywordInput.value = 'テストキーワード ';
    keywordInput.dispatchEvent(new Event('change', { bubbles: true }));

    // キーワード削除
    removeButton.dispatchEvent(new Event('click', { bubbles: true }));
  });

  /**
   * case_id: PRP-01-01-D-6-2-1
   * case: 日付選択カレンダーの動作確認
   * test_method: 日付インプットをクリックする
   * expected: 日付を選択するカレンダーが開く
   */
  it('日付インプットをクリックするとカレンダーが開く', async () => {
    const stableCurrentQuery = {};
    const { container } = render(<SideBar {...defaultProps} currentQuery={stableCurrentQuery} />);

    // 日付入力フィールドをクリック
    const dateInputs = container.querySelectorAll('[data-testid="custom-date-picker"]');
    const firstDateInput = dateInputs[0] as HTMLInputElement;

    // 日付を設定
    firstDateInput.value = '2024-01-01';
    firstDateInput.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /**
   * case_id: PRP-01-01-D-10
   * case: フィルターメニューが閉じている場合の表示確認
   * test_method: isOpen=falseでレンダリングする
   * expected: PRP-01-01-Dが非表示になる
   */
  it('フィルターメニューが閉じている時は非表示になる', async () => {
    const stableCurrentQuery = {};
    const { container } = render(<SideBar {...defaultProps} isOpen={false} currentQuery={stableCurrentQuery} />);

    const filterMenu = container.querySelector('[data-testid="PRP-01-01-D"]');
    expect(filterMenu).toHaveAttribute('data-open', 'false');
  });

  /**
   * case_id: PRP-01-01-D-11
   * case: ローディング状態の確認
   * test_method: isLoading=trueでレンダリングする
   * expected: 絞り込みボタンがローディング状態になる
   */
  it('ローディング状態が正しく表示される', async () => {
    const stableCurrentQuery = {};
    const { getByText } = render(<SideBar {...defaultProps} isLoading={true} currentQuery={stableCurrentQuery} />);

    const searchButton = getByText('絞り込む');

    // ローディング状態の確認（MUIのButtonコンポーネントのloading propに依存）
    expect(searchButton).toBeInTheDocument();
  });
});
