import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useTenantStore } from '@/modules/tenant/stores';

const useTenant = () => {
  const { tenantId, setTenantId } = useTenantStore();
  const params = useSearchParams();

  useEffect(() => {
    const tenantId = params.get('tenant_id');
    if (tenantId) {
      setTenantId(tenantId);
    }
  }, [params, setTenantId]);

  return { tenantId };
};

export default useTenant;
