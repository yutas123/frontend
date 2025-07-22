'use client';

import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';
import { OperatingStatementTable } from '@/feature/propertiesDetails/components/columnMapTable/OperatingStatementTable';

const OperatingStatementPage = () => {
  const { propertyId } = usePropertyId();

  return <OperatingStatementTable propertyId={propertyId || ''} />;
};

export default OperatingStatementPage;
