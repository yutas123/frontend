import type { SearchPropertiesParams } from '@/feature/properties/types/properties';
import { $api } from '@/shared/libs/api';

/**
 * 物件検索用のReact Queryフック
 */
export function useProperties(query: SearchPropertiesParams = {}) {
  return $api.useQuery(
    'get',
    '/api/v1/qs/searchProperties',
    {
      params: {
        query: query,
      },
    },
    {
      retry: false,
      cache: 'no-store',
    }
  );
}
