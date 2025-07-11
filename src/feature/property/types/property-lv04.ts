// LV04: ステータス表示とフォーマット - 日付フィールドと条件分岐

export interface Property {
  id: string;
  name: string; // 物件名
  projectName: string; // プロジェクト名
  primaryUse: string; // 主要用途
  location: string; // 所在地
  personInCharge: string; // 担当者名
  status: 'pending' | 'reviewing' | 'approved' | 'rejected' | 'sold'; // ステータス
  studyStartDate: string; // 検討開始日
  purchaseDate: string; // 購入日
}