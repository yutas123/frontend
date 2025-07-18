'use client';

import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import { MockTable } from '../MockTable';

interface BuildingTableProps {
  propertyId?: string;
}

export const BuildingTable = ({ propertyId }: BuildingTableProps) => {
  const { propertyDetails, isLoading, error } = usePropertyDetails(propertyId || '');

  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  if (!propertyDetails) {
    return <MockTable />;
  }

  // TODO: 実際の建物データを使用してテーブルを実装
  // propertyDetails には API から取得したデータが含まれています
  console.log('Building data:', propertyDetails);
  
  return <MockTable />;
};
