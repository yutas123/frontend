'use client';

import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import { MockTable } from '../MockTable';

interface OperatingStatementTableProps {
  propertyId?: string;
}

export const OperatingStatementTable = ({ propertyId }: OperatingStatementTableProps) => {
  const { propertyDetails, isLoading, error } = usePropertyDetails(propertyId || '');

  if (isLoading) {
    return <div>読み込み中...</div>;
  }

  if (error) {
    return <div>エラー: {error}</div>;
  }

  // TODO: 実際の運営状況データを使用してテーブルを実装
  if (propertyDetails) {
    console.log('Operating statement data:', propertyDetails);
  }

  return <MockTable />;
};
