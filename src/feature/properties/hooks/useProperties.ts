import { useQuery } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { searchProperties } from '@/feature/properties/services/propertyService';
import type { SearchPropertiesQuery } from '@/feature/properties/types/properties';

/**
 * 物件検索用のReact Queryフック
 */
export function useProperties(initialQuery: SearchPropertiesQuery = {}) {
  const [query, setQuery] = useState<SearchPropertiesQuery>(initialQuery);

  const queryResult = useQuery({
    queryKey: ['properties', 'search', query],
    queryFn: () => searchProperties(query),
    retry: false,
    staleTime: 0, // 相当于 cache: 'no-store'
  });

  const updateQuery = useCallback((newQuery: SearchPropertiesQuery) => {
    setQuery(newQuery);
  }, []);

  const clearQuery = useCallback(() => {
    setQuery({});
  }, []);

  return {
    ...queryResult,
    query,
    updateQuery,
    clearQuery,
  };
}
