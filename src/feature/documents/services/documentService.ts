import { client } from '@/shared/libs/api';
import type { paths } from '@/shared/libs/api/types/schema';

const getCommonHeaders = () => ({
  'x-actor-type': 'user' as const,
  'x-actor-oid': 'default-user-id', //変更
});

/**
 * 書類検索サービス
 * @param params - 検索パラメータ
 * @returns 検索結果
 */

// TODO: OpenAPI型定義を更新してheaderを任意にする
export const searchDocuments = async (
  queryParams: paths['/api/v1/qs/searchDocuments']['get']['parameters']['query']
) => {
  const response = await client.GET('/api/v1/qs/searchDocuments', {
    params: { query: queryParams },
    headers: getCommonHeaders(),
  });

  if (response.error) {
    throw new Error('書類検索に失敗しました');
  }
  return response.data;
};
