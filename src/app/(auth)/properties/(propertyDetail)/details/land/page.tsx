'use client';

import LandTable from '@/feature/propertiesDetails/components/columnMapTable/LandTable';
import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';

const LandPage = () => {
  const { propertyId } = usePropertyId();
  
  return <LandTable propertyId={propertyId} />;
};

export default LandPage;
