'use client';

import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';
import RentrollTable from '@/feature/propertiesDetails/components/columnMapTable/RentrollTable';

const RentRollPage = () => {
  const { propertyId } = usePropertyId();

  return <RentrollTable propertyId={propertyId || ''} />;
};

export default RentRollPage;
