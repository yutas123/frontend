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

export type PropertyDetailsQuery = operations['PropertyController_getProperty']['parameters']['query'];
export type PropertyDetailsResponse = components['schemas']['GetPropertyResponse'];

// 物件详情摘要类型
export interface PropertyDetailsSummary {
  id: string;
  name: string;
  // 建築住所
  buildingAddress: string;
  // 施工年/竣工年
  constructionYear: string;
  // 設計者
  designer: string;
  // 用途地域
  zoning: string;
  // 防火地域
  fireProtectionZone: string;
  // その他地域
  otherZone: string;
  // 主用途
  mainUsage: string;
  // 敷地面積
  siteArea: number;
  // 建築面積
  buildingArea: number;
  // 其他基本信息
  status: string;
  acquisitionRoute: string;
  evaluationStart?: string;
  dealDeadline?: string;
  purchaseDate?: string;
  location?: string;
  note?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface PropertyDetailsStore {
  propertyDetails: PropertyDetailsResponse | null;
  setPropertyDetails: (propertyDetails: PropertyDetailsResponse) => void;
  propertyDetailsSummary: () => PropertyDetailsSummary | null;
}
