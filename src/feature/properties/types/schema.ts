import { z } from 'zod';
import type { components } from '@/shared/libs/api/types/schema';

export const INFORMATION_ROUTES = [
  { value: 'direct', label: '直接入力' },
  { value: 'import', label: 'インポート' },
  { value: 'api', label: 'API連携' },
] as const;

// 物件ステータス
export const PROPERTY_STATUS_OPTIONS = [
  { value: 'HOLDING', label: '保有中' },
  { value: 'PENDING', label: '検討中' },
  { value: 'SOLD', label: '売却済' },
  { value: 'DROP', label: '検討断念' },
] as const;

// 情報入手ルート
export const ACQUISITION_ROUTE_OPTIONS = [
  { value: 'DIRECT', label: '直接' },
  { value: 'DOMESTIC', label: '社内' },
  { value: 'INTERMEDIATION', label: '仲介' },
] as const;

// ドロップ理由
export const DROP_REASON_OPTIONS = [
  { value: 'PRICE', label: '価格' },
  { value: 'LOCATION', label: '立地' },
  { value: 'COMPETITION', label: '他決' },
  { value: 'OTHER', label: 'その他' },
] as const;

// 便利な型定義
export type PropertyStatus = (typeof PROPERTY_STATUS_OPTIONS)[number]['value'];
export type AcquisitionRoute = (typeof ACQUISITION_ROUTE_OPTIONS)[number]['value'];
export type DropReason = (typeof DROP_REASON_OPTIONS)[number]['value'];

// ラベル取得用のヘルパー関数
export const getPropertyStatusLabel = (value: PropertyStatus): string => {
  return PROPERTY_STATUS_OPTIONS.find((option) => option.value === value)?.label || value;
};

export const getAcquisitionRouteLabel = (value: AcquisitionRoute): string => {
  return ACQUISITION_ROUTE_OPTIONS.find((option) => option.value === value)?.label || value;
};

export const getDropReasonLabel = (value: DropReason): string => {
  return DROP_REASON_OPTIONS.find((option) => option.value === value)?.label || value;
};

// CreatePropertyRequest用のZodスキーマ（バリデーション付き）
export const createPropertyRequestSchema = z.object({
  name: z
    .string()
    .min(1, '物件名は必須です')
    .max(100, '物件名は100文字以内で入力してください'),
  
  assignedTo: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value),
      '担当者IDは有効なUUID形式である必要があります'
    ),
  
  acquisitionRoute: z
    .enum(['DIRECT', 'DOMESTIC', 'INTERMEDIATION'])
    .optional()
});

// フォーム用のZodスキーマ
export const addPropertyFormSchema = z.object({
  propertyName: z
    .string()
    .min(1, '物件名は必須です')
    .max(100, '物件名は100文字以内で入力してください'),
  
  personInCharge: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value),
      '担当者IDは有効なUUID形式である必要があります'
    ),
  
  informationSourceRoute: z
    .enum(['DIRECT', 'DOMESTIC', 'INTERMEDIATION'])
    .optional()
});

// API型定義をエクスポート（OpenAPIスキーマから）
export type CreatePropertyRequest = components['schemas']['CreatePropertyRequest'];

// フォーム用の型定義
export type AddPropertyFormData = z.infer<typeof addPropertyFormSchema>;

