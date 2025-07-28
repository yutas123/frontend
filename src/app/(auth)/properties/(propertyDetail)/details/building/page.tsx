'use client';

import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';
import { BuildingTable } from '@/feature/propertiesDetails/components/columnMapTable/BuildingTable';

const BuildingPage = () => {
  const { propertyId } = usePropertyId();

  return <BuildingTable propertyId={propertyId || ''} />;
};

export default BuildingPage;
