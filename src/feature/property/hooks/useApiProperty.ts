import { useQuery } from '@tanstack/react-query';
import { client } from '@/shared/libs/api';
import type { components } from '@/shared/libs/api/types/schema';

type Property = components['schemas']['Property'];

/**
 * シンプルなAPI呼び出しのためのReact Queryフック
 */
export function useApiProperties() {
  return useQuery({
    queryKey: ['api-properties'],
    queryFn: async (): Promise<Property[]> => {
      const { data, error } = await client.GET('/properties');
      
      if (error) {
        throw new Error(error.message || 'プロパティの取得に失敗しました');
      }
      
      return data || [];
    },
  });
}