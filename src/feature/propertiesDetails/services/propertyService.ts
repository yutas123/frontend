import { client } from '@/shared/libs/api';
import type { paths } from '@/shared/libs/api/types/schema';

/**
 * 物件詳細取得サービス
 * @param id - 物件ID
 * @returns 物件詳細情報
 */
export const getProperty = async (id: string) => {
  const response = await client.GET('/api/v1/properties/{id}', {
    params: {
      path: { id },
      header: {
        'x-actor-type': 'user',
        'x-actor-oid': '1234567890', // TODO: ユーザーID
        'x-user-id': '1234567890', // TODO: ユーザーID
        'x-tenant-id': '1234567890', // TODO: テナントID
      },
    },
  });

  if (response.error) {
    throw new Error('物件詳細の取得に失敗しました');
  }

  return response.data;
};

/**
 * 物件更新サービス
 * @param id - 物件ID
 * @param data - 更新データ
 * @returns 更新後の物件情報
 */
export const updateProperty = async (
  id: string,
  data: paths['/api/v1/properties/{id}']['patch']['requestBody']['content']['application/json']
) => {
  const response = await client.PATCH('/api/v1/properties/{id}', {
    params: {
      path: { id },
      header: {
        'x-actor-type': 'user',
        'x-actor-oid': '1234567890', // TODO: ユーザーID
        'x-user-id': '1234567890', // TODO: ユーザーID
        'x-tenant-id': '1234567890', // TODO: テナントID
      },
    },
    body: data,
  });

  if (response.error) {
    throw new Error('物件の更新に失敗しました');
  }

  return response.data;
};

/**
 * 物件削除サービス
 * @param id - 物件ID
 * @returns 削除結果
 */
export const deleteProperty = async (id: string) => {
  const response = await client.DELETE('/api/v1/properties/{id}', {
    params: {
      path: { id },
      header: {
        'x-actor-type': 'user',
        'x-actor-oid': '1234567890', // TODO: ユーザーID
        'x-user-id': '1234567890', // TODO: ユーザーID
        'x-tenant-id': '1234567890', // TODO: テナントID
      },
    },
  });

  if (response.error) {
    throw new Error('物件の削除に失敗しました');
  }

  return response.data;
};

/**
 * 物件作成サービス
 * @param data - 物件作成データ
 * @returns 作成された物件情報
 */
export const createProperty = async (
  data: paths['/api/v1/properties']['post']['requestBody']['content']['application/json']
) => {
  const response = await client.POST('/api/v1/properties', {
    params: {
      header: {
        'x-actor-type': 'user',
        'x-actor-oid': '1234567890', // TODO: ユーザーID
        'x-user-id': '1234567890', // TODO: ユーザーID
        'x-tenant-id': '1234567890', // TODO: テナントID
      },
    },
    body: data,
  });

  if (response.error) {
    throw new Error('物件の作成に失敗しました');
  }

  return response.data;
};
