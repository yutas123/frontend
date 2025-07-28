import { client } from '@/shared/libs/api';
import type { paths } from '@/shared/libs/api/types/schema';

/**
 * 物件詳細取得サービス
 * @param id - 物件ID
 * @returns 物件詳細情報
 */
export const getProperty = async (id: string) => {
  // TODO: OpenAPI型定義を更新してheaderを任意にする
  const response = await (client as any).GET('/api/v1/properties/{id}', {
    params: {
      path: { id },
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
  /**
   * バージョンをが必須！
   */
  const propertyData = await getProperty(id);
  const updateData = {
    ...data,
    version: propertyData.version,
  };

  // TODO: OpenAPI型定義を更新してheaderを任意にする
  const response = await (client as any).PATCH('/api/v1/properties/{id}', {
    params: {
      path: { id },
    },
    body: updateData,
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
  // TODO: OpenAPI型定義を更新してheaderを任意にする
  const response = await (client as any).DELETE('/api/v1/properties/{id}', {
    params: {
      path: { id },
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
  // TODO: OpenAPI型定義を更新してheaderを任意にする
  const response = await (client as any).POST('/api/v1/properties', {
    body: data,
  });

  if (response.error) {
    throw new Error('物件の作成に失敗しました');
  }

  return response.data;
};

/**
 * ユーザー一覧取得サービス
 * @returns ユーザーのIDと名前のマッピング配列
 */
export const getUserIdNameMappings = async () => {
  const response = await (client as any).GET('/api/v1/users/id-name-mappings', {
  });

  if (response.error) {
    throw new Error('ユーザー一覧の取得に失敗しました');
  }

  return response.data;
};

/**
 * 書類解析結果取込サービス
 * @param propertyId - 物件ID
 * @returns 書類ファイル名の配列
 */
export const importAnalysisResult = async (propertyId: string): Promise<string[]> => {
  try {
    const response = await client.POST('/api/v1/analyses/import/{propertyId}', {
      params: { path: { propertyId } },
    });

    if (response.error) {
      throw new Error('書類解析結果の取り込みに失敗しました');
    }

    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error('Import analysis result error:', error);
    throw error;
  }
};
