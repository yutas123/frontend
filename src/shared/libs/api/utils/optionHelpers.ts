import type { components } from '@/shared/libs/api/types/schema';

type AcquisitionRoute = components['schemas']['CreatePropertyRequest']['acquisitionRoute'];

interface SelectOption<T = string> {
  value: T;
  label: string;
}

export const getAcquisitionRouteOptions = (): SelectOption<AcquisitionRoute>[] => {
  return [
    { value: 'DIRECT', label: '直接' },
    { value: 'DOMESTIC', label: '社内' },
    { value: 'INTERMEDIATION', label: '仲介' },
  ];
};
