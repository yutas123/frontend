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
