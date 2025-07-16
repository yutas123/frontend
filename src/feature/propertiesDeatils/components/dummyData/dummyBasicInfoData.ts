export interface FormDataType {
  propertyName: string;
  projectName: string;
  owner: string;
  remarks: string;
  source: number;
  status: number;
  dropReason: number;
  lastUpdated: string;
}

export const mockBasicInfoData: FormDataType = {
  propertyName: '赤坂ビル',
  projectName: '新築プロジェクト',
  owner: '田中一郎',
  remarks: 'この物件は重要。',
  source: 2,
  status: 1,
  dropReason: 3,
  lastUpdated: new Date().toISOString(),
};
