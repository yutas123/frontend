// LV03: データ分離とTypeScript - 基本的な型定義

export interface Property {
  id: string;
  name: string; // 物件名
  projectName: string; // プロジェクト名
  primaryUse: string; // 主要用途
  location: string; // 所在地
  personInCharge: string; // 担当者名
  status: 'pending' | 'reviewing' | 'approved' | 'rejected' | 'sold'; // ステータス
}