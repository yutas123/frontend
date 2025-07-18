import type { SearchPropertiesQuery, SearchPropertiesResponse } from '@/feature/properties/types/properties';
import { client } from '@/shared/libs/api';
import type { components } from '@/shared/libs/api/types/schema';

/**
 * 物件作成サービス
 * @param data - 物件作成データ
 * @returns 作成された物件情報
 */
export const createProperty = async (data: components['schemas']['CreatePropertyRequest']) => {
  // TODO: OpenAPI型定義を更新してheaderを任意にする
  const response = await (client.POST as any)('/api/v1/properties', {
    body: data,
  });

  if (response.error) {
    throw new Error('物件の作成に失敗しました');
  }

  return response.data;
};

/**
 * 物件検索サービス
 * @param query - 検索条件
 * @returns 検索結果
 */
export const searchProperties = async (query: SearchPropertiesQuery = {}): Promise<SearchPropertiesResponse> => {
  const response = await client.GET('/api/v1/qs/searchProperties', {
    params: {
      query,
    },
  });

  if (response.error) {
    throw new Error('物件の検索に失敗しました');
  }

  return response.data || { items: [] };
};
