'use client';

import MaintenanceInspectionTable from '@/feature/propertiesDetails/components/columnMapTable/MaintenanceInspectionTable';
import { usePropertyId } from '@/feature/properties/hooks/usePropertyId';

const MaintenanceInspectionPage = () => {
  const { propertyId } = usePropertyId();
  
  return <MaintenanceInspectionTable propertyId={propertyId} />;
};

export default MaintenanceInspectionPage;
