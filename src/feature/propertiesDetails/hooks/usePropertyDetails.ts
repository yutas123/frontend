import { useCallback, useEffect, useState } from 'react';
import { useStore } from 'zustand';
import { getProperty, updateProperty } from '@/feature/propertiesDetails/services';
import { createPropertyDetailsStore } from '@/feature/propertiesDetails/stores/useDetailsStore';
import type { PropertyDetailsSummary } from '@/feature/propertiesDetails/types/details';

/**
 * 物件詳細データを管理するカスタムフック
 * @param propertyId - 物件ID
 * @returns 物件詳細データとローディング状態
 */
export const usePropertyDetails = (propertyId: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Zustandストアインスタンスを作成
  const [store] = useState(() => createPropertyDetailsStore());

  // ストアから状態を取得
  const propertyDetails = useStore(store, (state) => state.propertyDetails);
  const setPropertyDetails = useStore(store, (state) => state.setPropertyDetails);
  const propertyDetailsSummary = useStore(store, (state) => state.propertyDetailsSummary);

  /**
   * 物件詳細データを取得する関数
   */
  const fetchPropertyDetails = useCallback(
    async (id: string) => {
      if (!id) return;

      setIsLoading(true);
      setError(null);

      try {
        const data = await getProperty(id);
        if (data) {
          setPropertyDetails(data);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '物件データの取得に失敗しました';
        setError(errorMessage);
        console.error('物件データの取得に失敗:', err);
      } finally {
        setIsLoading(false);
      }
    },
    [setPropertyDetails]
  );

  /**
   * 物件詳細データを更新する関数
   */
  const refetchPropertyDetails = useCallback(() => {
    if (propertyId) {
      fetchPropertyDetails(propertyId);
    }
  }, [propertyId, fetchPropertyDetails]);

  /**
   * 物件データを更新する関数
   * @param data - 更新するデータ
   * @param key - 更新するフィールドのキー
   */
  const updatePropertyData = useCallback(
    async (data: Record<string, any>, key?: string) => {
      if (!propertyId) return;

      setIsLoading(true);
      setError(null);

      try {
        const updatedData = await updateProperty(propertyId, data);
        if (updatedData) {
          setPropertyDetails(updatedData);
        }
        console.log(`${key || 'データ'}を更新しました:`, data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '物件データの更新に失敗しました';
        setError(errorMessage);
        console.error('物件データの更新に失敗:', err);
        throw err; // エラーを再throw して呼び出し元で処理できるようにする
      } finally {
        setIsLoading(false);
      }
    },
    [propertyId, setPropertyDetails]
  );

  /**
   * 物件詳細サマリーを取得する関数
   */
  const getSummary = useCallback((): PropertyDetailsSummary | null => {
    return propertyDetailsSummary();
  }, [propertyDetailsSummary]);

  // 初回マウント時にデータを取得
  useEffect(() => {
    if (propertyId) {
      fetchPropertyDetails(propertyId);
    }
  }, [propertyId, fetchPropertyDetails]);

  return {
    // データ
    propertyDetails,
    summary: getSummary(),

    // 状態
    isLoading,
    error,

    // アクション
    // TODO: データ取得のAPIを追加する
    // fetch: fetchPropertyDetails,
    refetch: refetchPropertyDetails,
    update: updatePropertyData,
  };
};
