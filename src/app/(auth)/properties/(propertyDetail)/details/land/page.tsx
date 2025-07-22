'use client';

import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';
import LandTable from '@/feature/propertiesDetails/components/columnMapTable/LandTable';

const LandPage = () => {
  const { propertyId } = usePropertyId();

  return <LandTable propertyId={propertyId || ''} />;
};

export default LandPage;
