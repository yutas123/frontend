import { useCallback } from 'react';
import { searchDocuments as searchDocumentsService } from '@/feature/documents/services';
import type { SearchDocumentsQuery } from '@/feature/documents/types/documents';
import { useDocumentsContext } from './useDocumentsContext';

export const useDocuments = () => {
  // ストアから状態を取得
  const documents = useDocumentsContext((state) => state.documents);
  const isLoading = useDocumentsContext((state) => state.isLoading);
  const error = useDocumentsContext((state) => state.error);
  const searchParams = useDocumentsContext((state) => state.searchParams);
  const currentDirectory = useDocumentsContext((state) => state.currentDirectory);

  // アクション関数を取得
  const setDocuments = useDocumentsContext((state) => state.setDocuments);
  const setIsLoading = useDocumentsContext((state) => state.setIsLoading);
  const setError = useDocumentsContext((state) => state.setError);
  const setSearchParams = useDocumentsContext((state) => state.setSearchParams);
  const clearDocuments = useDocumentsContext((state) => state.clearDocuments);
  const setCurrentDirectory = useDocumentsContext((state) => state.setCurrentDirectory);

  /**
   * 書類検索を実行する関数（業務ロジック）
   */
  const search = useCallback(
    async (params: SearchDocumentsQuery) => {
      setIsLoading(true);
      setError(null);
      setSearchParams(params);

      try {
        const response = await searchDocumentsService(params);
        setDocuments(response?.data || []);
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '書類検索に失敗しました';
        setError(errorMessage);
        setDocuments([]);
      } finally {
        setIsLoading(false);
      }
    },
    [setIsLoading, setError, setSearchParams, setDocuments]
  );

  /**
   * 検索結果を更新する関数
   */
  const refetch = useCallback(async () => {
    if (searchParams) {
      await search(searchParams);
    }
  }, [search, searchParams]);

  /**
   * エラーをクリアする関数
   */
  const clearError = useCallback(() => {
    setError(null);
  }, [setError]);

  return {
    // データ
    documents,
    searchParams,
    currentDirectory,

    // 状態
    isLoading,
    error,

    // アクション
    search,
    refetch,
    clearDocuments,
    setCurrentDirectory,
    clearError,
  };
};
