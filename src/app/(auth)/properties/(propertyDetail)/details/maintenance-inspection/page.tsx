'use client';

import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';
import MaintenanceInspectionTable from '@/feature/propertiesDetails/components/columnMapTable/MaintenanceInspectionTable';

const MaintenanceInspectionPage = () => {
  const { propertyId } = usePropertyId();

  return <MaintenanceInspectionTable propertyId={propertyId || ''} />;
};

export default MaintenanceInspectionPage;
