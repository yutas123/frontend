'use client';

import { OperatingStatementTable } from '@/feature/propertiesDetails/components/columnMapTable/OperatingStatementTable';
import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';

const OperatingStatementPage = () => {
  const { propertyId } = usePropertyId();
  
  return <OperatingStatementTable propertyId={propertyId} />;
};

export default OperatingStatementPage;
