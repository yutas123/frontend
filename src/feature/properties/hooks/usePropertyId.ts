'use client';

import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect } from 'react';
import { usePropertyIdContext } from '@/feature/properties/hooks/usePropertyIdContext';

/**
 * Property ID を管理するカスタムフック
 * URL パラメータから property_id を取得して store に保存する
 */
export const usePropertyId = () => {
  const searchParams = useSearchParams();

  const propertyId = usePropertyIdContext((state) => state.propertyId);
  const setPropertyId = usePropertyIdContext((state) => state.setPropertyId);
  const clearPropertyId = usePropertyIdContext((state) => state.clearPropertyId);

  const getPropertyIdFromUrl = useCallback((): string | null => {
    return searchParams.get('property_id');
  }, [searchParams]);

  const syncPropertyIdFromUrl = useCallback(() => {
    const urlPropertyId = getPropertyIdFromUrl();
    if (urlPropertyId && urlPropertyId !== propertyId) {
      console.log('syncPropertyIdFromUrl', urlPropertyId);
      setPropertyId(urlPropertyId);
    } else if (!urlPropertyId && propertyId) {
      console.log('clearPropertyId', propertyId);
      // clearPropertyId();
    }
  }, [
    getPropertyIdFromUrl,
    propertyId,
    setPropertyId,
    // clearPropertyId
  ]);

  const updatePropertyId = useCallback(
    (newPropertyId: string | null) => {
      setPropertyId(newPropertyId);
    },
    [setPropertyId]
  );

  useEffect(() => {
    syncPropertyIdFromUrl();
  }, [syncPropertyIdFromUrl]);

  return {
    // データ
    propertyId,

    // アクション
    setPropertyId: updatePropertyId,
    clearPropertyId,
    getPropertyIdFromUrl,
    syncPropertyIdFromUrl,
  };
};
