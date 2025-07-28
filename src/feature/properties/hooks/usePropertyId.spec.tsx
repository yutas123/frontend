import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import { usePropertyId } from './usePropertyId';

// 依存関数のモック
const mockUseSearchParams = vi.fn();
const mockUsePropertyIdContext = vi.fn();

vi.mock('next/navigation', () => ({
  useSearchParams: () => mockUseSearchParams(),
}));

vi.mock('@/feature/properties/hooks/usePropertyIdContext', () => ({
  usePropertyIdContext: (selector: any) => mockUsePropertyIdContext(selector),
}));

// モック状態管理用のオブジェクト
const mockState = {
  propertyId: null as string | null,
  setPropertyId: vi.fn(),
  clearPropertyId: vi.fn(),
};

// mockUsePropertyIdContextのセレクター実装
const createMockUsePropertyIdContext = (state: any) => (selector: any) => {
  return selector(state);
};

describe('usePropertyId', () => {
  const mockSearchParams = {
    get: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();

    // デフォルトの状態をリセット
    mockState.propertyId = null;
    mockState.setPropertyId = vi.fn();
    mockState.clearPropertyId = vi.fn();

    // モックの初期設定
    mockUseSearchParams.mockReturnValue(mockSearchParams);
    mockUsePropertyIdContext.mockImplementation(createMockUsePropertyIdContext(mockState));
    mockSearchParams.get.mockReturnValue(null);
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-1
   * case: usePropertyIdの初期化
   * test_method: フックを初期化する
   * expected: 初期状態が正しく取得される
   */
  it('初期状態が正しく取得される', () => {
    const { result } = renderHook(() => usePropertyId());

    // 初期状態の確認
    expect(result.current.propertyId).toBe(null);
    expect(typeof result.current.setPropertyId).toBe('function');
    expect(typeof result.current.clearPropertyId).toBe('function');
    expect(typeof result.current.getPropertyIdFromUrl).toBe('function');
    expect(typeof result.current.syncPropertyIdFromUrl).toBe('function');
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-2
   * case: URLパラメータからproperty_idを取得
   * test_method: URL searchParamsでproperty_idが設定されている状態
   * expected: getPropertyIdFromUrl()がURLの値を返す
   */
  it('URLパラメータからproperty_idを正しく取得する', () => {
    const testPropertyId = 'test-property-123';
    mockSearchParams.get.mockReturnValue(testPropertyId);

    const { result } = renderHook(() => usePropertyId());

    // URLからproperty_idを取得
    const urlPropertyId = result.current.getPropertyIdFromUrl();
    expect(urlPropertyId).toBe(testPropertyId);
    expect(mockSearchParams.get).toHaveBeenCalledWith('property_id');
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-3
   * case: URLパラメータにproperty_idが存在しない場合
   * test_method: URL searchParamsでproperty_idが設定されていない状態
   * expected: getPropertyIdFromUrl()がnullを返す
   */
  it('URLパラメータにproperty_idがない場合nullを返す', () => {
    mockSearchParams.get.mockReturnValue(null);

    const { result } = renderHook(() => usePropertyId());

    // URLからproperty_idを取得
    const urlPropertyId = result.current.getPropertyIdFromUrl();
    expect(urlPropertyId).toBe(null);
    expect(mockSearchParams.get).toHaveBeenCalledWith('property_id');
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-4
   * case: syncPropertyIdFromUrlの動作確認（URLにIDがある場合）
   * test_method: URLにproperty_idがあり、storeのIDと異なる場合
   * expected: setPropertyIdが新しいIDで呼び出される
   */
  it('URLのproperty_idがstoreと異なる場合に同期される', () => {
    const urlPropertyId = 'url-property-123';
    const storePropertyId = 'store-property-456';

    mockSearchParams.get.mockReturnValue(urlPropertyId);
    mockState.propertyId = storePropertyId;

    const { result } = renderHook(() => usePropertyId());

    // 同期実行
    result.current.syncPropertyIdFromUrl();

    // setPropertyIdが呼び出される
    expect(mockState.setPropertyId).toHaveBeenCalledWith(urlPropertyId);
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-5
   * case: syncPropertyIdFromUrlの動作確認（URLとstoreが同じ場合）
   * test_method: URLとstoreのproperty_idが同じ場合
   * expected: setPropertyIdが呼び出されない
   */
  it('URLとstoreのproperty_idが同じ場合は同期されない', () => {
    const samePropertyId = 'same-property-123';

    mockSearchParams.get.mockReturnValue(samePropertyId);
    mockState.propertyId = samePropertyId;

    const { result } = renderHook(() => usePropertyId());

    // 同期実行
    result.current.syncPropertyIdFromUrl();

    // setPropertyIdが呼び出されない
    expect(mockState.setPropertyId).not.toHaveBeenCalled();
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-6
   * case: syncPropertyIdFromUrlの動作確認（URLにIDがない場合）
   * test_method: URLにproperty_idがなく、storeにIDがある場合
   * expected: clearPropertyIdは呼び出されない（コメントアウト）
   */
  it('URLにIDがなくstoreにIDがある場合の動作確認', () => {
    const storePropertyId = 'store-property-123';

    mockSearchParams.get.mockReturnValue(null);
    mockState.propertyId = storePropertyId;

    const { result } = renderHook(() => usePropertyId());

    // 同期実行
    result.current.syncPropertyIdFromUrl();

    // clearPropertyIdは呼び出されない（コメントアウトされている）
    expect(mockState.clearPropertyId).not.toHaveBeenCalled();
    expect(mockState.setPropertyId).not.toHaveBeenCalled();
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-7
   * case: updatePropertyIdの動作確認
   * test_method: setPropertyId関数を呼び出す
   * expected: updatePropertyIdがsetPropertyIdを呼び出す
   */
  it('updatePropertyIdが正しく動作する', () => {
    const { result } = renderHook(() => usePropertyId());

    const newPropertyId = 'new-property-123';

    // updatePropertyIdを実行
    result.current.setPropertyId(newPropertyId);

    // setPropertyIdが呼び出される
    expect(mockState.setPropertyId).toHaveBeenCalledWith(newPropertyId);
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-8
   * case: updatePropertyIdでnullを設定
   * test_method: setPropertyIdでnullを設定する
   * expected: setPropertyIdがnullで呼び出される
   */
  it('updatePropertyIdでnullを正しく設定できる', () => {
    const { result } = renderHook(() => usePropertyId());

    // nullでupdatePropertyIdを実行
    result.current.setPropertyId(null);

    // setPropertyIdがnullで呼び出される
    expect(mockState.setPropertyId).toHaveBeenCalledWith(null);
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-9
   * case: clearPropertyIdの動作確認
   * test_method: clearPropertyId関数を呼び出す
   * expected: clearPropertyIdが呼び出される
   */
  it('clearPropertyIdが正しく動作する', () => {
    const { result } = renderHook(() => usePropertyId());

    // clearPropertyIdを実行
    result.current.clearPropertyId();

    // clearPropertyIdが呼び出される
    expect(mockState.clearPropertyId).toHaveBeenCalled();
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-10
   * case: useEffectによる自動同期の確認
   * test_method: フックの初期化時にuseEffectが実行される
   * expected: syncPropertyIdFromUrlが自動実行される
   */
  it('初期化時にsyncPropertyIdFromUrlが自動実行される', () => {
    const urlPropertyId = 'auto-sync-property-123';
    mockSearchParams.get.mockReturnValue(urlPropertyId);
    mockState.propertyId = null;

    renderHook(() => usePropertyId());

    // useEffectによりsetPropertyIdが自動実行される
    expect(mockState.setPropertyId).toHaveBeenCalledWith(urlPropertyId);
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-11
   * case: searchParamsの変更による再同期
   * test_method: searchParamsが変更された場合の動作確認
   * expected: syncPropertyIdFromUrlが再実行される
   */
  it('searchParamsの変更時に再同期される', () => {
    const initialPropertyId = 'initial-property-123';
    const updatedPropertyId = 'updated-property-456';

    // 初期状態
    mockSearchParams.get.mockReturnValue(initialPropertyId);
    mockState.propertyId = null;

    const { rerender } = renderHook(() => usePropertyId());

    // 初回の同期確認
    expect(mockState.setPropertyId).toHaveBeenCalledWith(initialPropertyId);

    // モックをクリア
    vi.clearAllMocks();
    mockState.setPropertyId = vi.fn();

    // searchParamsを更新
    mockSearchParams.get.mockReturnValue(updatedPropertyId);
    mockState.propertyId = initialPropertyId;

    // 再レンダリング（searchParamsの変更をシミュレート）
    rerender();

    // 再同期の確認
    expect(mockState.setPropertyId).toHaveBeenCalledWith(updatedPropertyId);
  });

  /**
   * case_id: HOOK-PROP-ID-01-A-12
   * case: コンソールログの確認
   * test_method: syncPropertyIdFromUrl実行時のログ出力確認
   * expected: 適切なログが出力される
   */
  it('syncPropertyIdFromUrl実行時に適切なログが出力される', () => {
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    const urlPropertyId = 'log-test-property-123';
    mockSearchParams.get.mockReturnValue(urlPropertyId);
    mockState.propertyId = 'different-property-456';

    const { result } = renderHook(() => usePropertyId());

    // 同期実行
    result.current.syncPropertyIdFromUrl();

    // ログが出力される
    expect(consoleSpy).toHaveBeenCalledWith('syncPropertyIdFromUrl', urlPropertyId);

    consoleSpy.mockRestore();
  });
});
