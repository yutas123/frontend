'use client';

import { BuildingTable } from '@/feature/propertiesDetails/components/columnMapTable/BuildingTable';
import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';

const BuildingPage = () => {
  const { propertyId } = usePropertyId();
  
  return <BuildingTable propertyId={propertyId} />;
};

export default BuildingPage;
