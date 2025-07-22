import type { components, operations } from '@/shared/libs/api/types/schema';

// 仮 物件情報(土地)
export interface LandDetailsResponse {
  id: string;
  item: string;
  content: string;
  remark: string;
  reference: string;
  lastUpdated: string; // ISO 8601
  updater: string;
}

// 仮 物件情報(建物)
export interface BuildingDetailsResponse {
  id: string;
  item: string;
  content: string;
  remark: string;
  reference: string;
  lastUpdated: string; // ISO 8601
  updater: string;
}

// 仮レントロール
export interface RentrollDetailsResponse {
  id: string;
  floor: string;
  section: string;
  tenantName: string;
  usage: string;
  contractType: string;
  rentMonthly: string;
  rentPerUnit: string;
  commonFeeMonthly: string;
  commonFeePerUnit: string;
  contractStartDate: string; // ISO 8601
  contractEndDate: string; // ISO 8601
  rentalAreaSqm: string;
  rentalAreaTsubo: string;
  depositAmount: string;
  depositMonths: string;
  initialContractStartDate: string; // ISO 8601
  note: string;
  reference: string;
  lastUpdated: string; // ISO 8601
}

//保守点検
export interface MaintenanceInspectionResponse {
  id: string;
  item: string;
  legal: boolean;
  lastAction: string;
  content: string[];
  reference: string;
  lastUpdated: string;
}

//TODO: MonthKey一元管理
export type MonthKey =
  | '2025-04'
  | '2025-05'
  | '2025-06'
  | '2025-07'
  | '2025-08'
  | '2025-09'
  | '2025-10'
  | '2025-11'
  | '2025-12'
  | '2026-01'
  | '2026-02'
  | '2026-03';

export interface OperatingResponse {
  id: string;
  category: '収入' | '支出' | '小計' | '合計';
  subCategory: string;
  values: Record<MonthKey, number>;
}

export interface OperatingApiResponse {
  months: MonthKey[];
  data: OperatingResponse[];
}

export type PropertyDetailsQuery = operations['PropertyController_getProperty']['parameters']['query'];
export type PropertyDetailsResponse = components['schemas']['GetPropertyResponse'];

// 物件详情摘要类型 - 基本物件信息 + 属性信息的组合
export type PropertyDetailsSummary = {
  // 基本物件信息
  id: string;
  name: string;
  status: string;
  acquisitionRoute: string;
  evaluationStart?: string;
  dealDeadline?: string;
  purchaseDate?: string;
  dropReason?: string;
  note?: string;
  deletedAt?: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
  location?: string;

  // 属性メタ情報 (Store実装で追加される追加フィールド)
  propertyAttributeId?: string;
  propertyId?: string;
  attributeDeletedAt?: string;
  attributeCreatedAt?: string;
  attributeUpdatedAt?: string;
  attributeCreatedBy?: string;
  attributeUpdatedBy?: string;
  attributeDeletedBy?: string;
} & Omit<
  components['schemas']['GetPropertyAttributeResponse'],
  'id' | 'propertyId' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy' | 'deletedAt'
>;

export interface PropertyDetailsStore {
  propertyDetails: PropertyDetailsResponse | null;
  setPropertyDetails: (propertyDetails: PropertyDetailsResponse) => void;
  propertyDetailsSummary: () => PropertyDetailsSummary | null;
}
