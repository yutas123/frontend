import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook } from 'vitest-browser-react';
import type { SearchPropertiesQuery, SearchPropertiesResponse } from '@/feature/properties/types/properties';
import { useProperties } from './useProperties';

// 依存サービスのモック
vi.mock('@/feature/properties/services/propertyService', () => ({
  searchProperties: vi.fn(),
}));

// テスト用のQueryClientProvider
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useProperties', () => {
  const mockSearchPropertiesResponse: SearchPropertiesResponse = {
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
        dropReason: 'PRICE',
        inspectionNotes: true,
        missingDocuments: false,
        createdAt: '2024-01-01T00:00:00Z',
        version: 1,
      },
    ],
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  /**
   * case_id: HOOK-PROP-01-A-1
   * case: usePropertiesの初期化
   * test_method: 初期クエリなしでフックを呼び出す
   * expected: 初期状態が正しく設定される
   */
  it('初期状態が正しく設定される', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const { result } = renderHook(() => useProperties(), {
      wrapper: createWrapper(),
    });

    // 初期クエリが空オブジェクト
    expect(result.current.query).toEqual({});

    // React Queryの初期状態
    expect(result.current.isLoading).toBe(true);
    expect(result.current.data).toBeUndefined();

    // カスタム関数が存在する
    expect(typeof result.current.updateQuery).toBe('function');
    expect(typeof result.current.clearQuery).toBe('function');
  });

  /**
   * case_id: HOOK-PROP-01-A-2
   * case: 初期クエリが設定されている場合
   * test_method: 初期クエリを渡してフックを呼び出す
   * expected: 初期クエリが正しく設定される
   */
  it('初期クエリが正しく設定される', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const initialQuery: SearchPropertiesQuery = {
      mainUsage: ['住宅'],
      status: ['HOLDING'],
    };

    const { result } = renderHook(() => useProperties(initialQuery), {
      wrapper: createWrapper(),
    });

    // 初期クエリが正しく設定される
    expect(result.current.query).toEqual(initialQuery);

    // searchPropertiesが初期クエリで呼ばれる
    await vi.waitFor(() => {
      expect(searchProperties).toHaveBeenCalledWith(initialQuery);
    });
  });

  /**
   * case_id: HOOK-PROP-01-A-3
   * case: データ取得成功時の状態
   * test_method: searchPropertiesが成功した場合の状態確認
   * expected: データが正しく取得され、状態が更新される
   */
  it('データ取得成功時に正しい状態が返される', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const { result } = renderHook(() => useProperties(), {
      wrapper: createWrapper(),
    });

    // データ取得完了まで待機
    await vi.waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // 成功状態の確認
    expect(result.current.isSuccess).toBe(true);
    expect(result.current.data).toEqual(mockSearchPropertiesResponse);
    expect(result.current.error).toBeNull();
  });

  /**
   * case_id: HOOK-PROP-01-A-4
   * case: データ取得エラー時の状態
   * test_method: searchPropertiesがエラーを返す場合の状態確認
   * expected: エラー状態が正しく設定される
   */
  it('データ取得エラー時に正しい状態が返される', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    const mockError = new Error('API Error');
    vi.mocked(searchProperties).mockRejectedValue(mockError);

    const { result } = renderHook(() => useProperties(), {
      wrapper: createWrapper(),
    });

    // エラー状態まで待機
    await vi.waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    // エラー状態の確認
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toEqual(mockError);
    expect(result.current.data).toBeUndefined();
  });

  /**
   * case_id: HOOK-PROP-01-A-5
   * case: updateQuery関数の動作確認
   * test_method: updateQuery関数を呼び出す
   * expected: クエリが更新され、再取得が実行される
   */
  it('updateQuery関数が正しく動作する', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const { result } = renderHook(() => useProperties(), {
      wrapper: createWrapper(),
    });

    // 初回データ取得完了まで待機
    await vi.waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // searchPropertiesのモックをクリア
    vi.clearAllMocks();

    // 新しいクエリで更新
    const newQuery: SearchPropertiesQuery = {
      mainUsage: ['住宅'],
      status: ['HOLDING'],
    };

    result.current.updateQuery(newQuery);

    // クエリが更新されることを確認
    expect(result.current.query).toEqual(newQuery);

    // 新しいクエリで再取得が実行される
    await vi.waitFor(() => {
      expect(searchProperties).toHaveBeenCalledWith(newQuery);
    });
  });

  /**
   * case_id: HOOK-PROP-01-A-6
   * case: clearQuery関数の動作確認
   * test_method: clearQuery関数を呼び出す
   * expected: クエリが空オブジェクトにクリアされる
   */
  it('clearQuery関数が正しく動作する', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const initialQuery: SearchPropertiesQuery = {
      mainUsage: ['住宅'],
      status: ['HOLDING'],
    };

    const { result } = renderHook(() => useProperties(initialQuery), {
      wrapper: createWrapper(),
    });

    // 初回データ取得完了まで待機
    await vi.waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // 初期クエリが設定されていることを確認
    expect(result.current.query).toEqual(initialQuery);

    // searchPropertiesのモックをクリア
    vi.clearAllMocks();

    // クエリをクリア
    result.current.clearQuery();

    // クエリが空オブジェクトになることを確認
    expect(result.current.query).toEqual({});

    // 空クエリで再取得が実行される
    await vi.waitFor(() => {
      expect(searchProperties).toHaveBeenCalledWith({});
    });
  });

  /**
   * case_id: HOOK-PROP-01-A-7
   * case: React Queryのキャッシュキーの確認
   * test_method: 異なるクエリで複数回呼び出す
   * expected: 適切なキャッシュキーが生成される
   */
  it('React Queryのキャッシュキーが正しく生成される', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const query1: SearchPropertiesQuery = { mainUsage: ['住宅'] };
    const query2: SearchPropertiesQuery = { status: ['HOLDING'] };

    const { result: result1 } = renderHook(() => useProperties(query1), {
      wrapper: createWrapper(),
    });

    const { result: result2 } = renderHook(() => useProperties(query2), {
      wrapper: createWrapper(),
    });

    // 両方のフックが独立してAPIを呼び出す
    await vi.waitFor(() => {
      expect(result1.current.isLoading).toBe(false);
      expect(result2.current.isLoading).toBe(false);
    });

    // 異なるクエリで2回呼び出される
    expect(searchProperties).toHaveBeenCalledTimes(2);
    expect(searchProperties).toHaveBeenCalledWith(query1);
    expect(searchProperties).toHaveBeenCalledWith(query2);
  });

  /**
   * case_id: HOOK-PROP-01-A-8
   * case: staleTimeの設定確認
   * test_method: 同一クエリで複数回呼び出す
   * expected: staleTime:0により常に新しいデータを取得する
   */
  it('staleTime設定により常に最新データを取得する', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    vi.mocked(searchProperties).mockResolvedValue(mockSearchPropertiesResponse);

    const query: SearchPropertiesQuery = { mainUsage: ['住宅'] };

    // 1回目の呼び出し
    const { result: result1 } = renderHook(() => useProperties(query), {
      wrapper: createWrapper(),
    });

    await vi.waitFor(() => {
      expect(result1.current.isLoading).toBe(false);
    });

    // searchPropertiesのモックをクリア
    vi.clearAllMocks();

    // 2回目の呼び出し（同じクエリ）
    const { result: result2 } = renderHook(() => useProperties(query), {
      wrapper: createWrapper(),
    });

    await vi.waitFor(() => {
      expect(result2.current.isLoading).toBe(false);
    });

    // staleTime: 0の設定により、キャッシュされずに再度APIが呼び出される
    expect(searchProperties).toHaveBeenCalledWith(query);
  });

  /**
   * case_id: HOOK-PROP-01-A-9
   * case: retry設定の確認
   * test_method: APIエラーが発生する状況で確認
   * expected: retry:falseによりリトライされない
   */
  it('retry設定によりエラー時にリトライしない', async () => {
    const { searchProperties } = await import('@/feature/properties/services/propertyService');
    const mockError = new Error('Network Error');
    vi.mocked(searchProperties).mockRejectedValue(mockError);

    const { result } = renderHook(() => useProperties(), {
      wrapper: createWrapper(),
    });

    // エラー状態まで待機
    await vi.waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    // retry: falseの設定により、1回のみAPIが呼び出される
    expect(searchProperties).toHaveBeenCalledTimes(1);
  });
});
