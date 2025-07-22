'use client';

import RentrollTable from '@/feature/propertiesDetails/components/columnMapTable/RentrollTable';
import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';

const RentRollPage = () => {
  const { propertyId } = usePropertyId();
  
  return <RentrollTable propertyId={propertyId} />;
};

export default RentRollPage;
