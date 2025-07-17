import { client } from '@/shared/libs/api';
import type { components } from '@/shared/libs/api/types/schema';

/**
 * 物件作成サービス
 * @param data - 物件作成データ
 * @returns 作成された物件情報
 */
export const createProperty = async (data: components['schemas']['CreatePropertyRequest']) => {
  const response = await client.POST('/api/v1/properties', {
    params: {
      header: {
        'x-actor-type': 'user',
        'x-actor-oid': 'dummy-user-oid', // TODO: ユーザーOIDを取得する
        'x-user-id': 'dummy-user-id', // TODO: ユーザーIDを取得する
        'x-tenant-id': 'dummy-tenant-id', // TODO: テナントIDを取得する
      },
    },
    body: data,
  });

  if (response.error) {
    throw new Error('物件の作成に失敗しました');
  }

  return response.data;
};
