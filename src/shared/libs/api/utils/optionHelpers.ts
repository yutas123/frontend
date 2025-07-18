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

export const getAssignedToOptions = (): SelectOption<string>[] => {
  return [
    { value: 'user-123', label: '田中ゆうき' },
    { value: 'user-456', label: '五十嵐なおこ' },
    { value: 'user-789', label: '佐藤太郎' },
    { value: '550e8400-e29b-41d4-a716-446655440001', label: '鈴木次郎' },
    { value: '550e8400-e29b-41d4-a716-446655440002', label: '高橋美咲' },
  ];
};
