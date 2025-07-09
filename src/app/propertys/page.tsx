import { useState } from 'react';
import { Search } from '@/shared/ui/Search';

export const PropertySearchBar = () => {
  const [query, setQuery] = useState('');

  return (
    <Search
      placeholder='物件名・担当者名などで検索'
      searchValue={query}
      onSearch={(value) => {
        setQuery(value);
        // 🔍 検索処理をトリガー：usePropertyList に渡すなど
      }}
    />
  );
};
