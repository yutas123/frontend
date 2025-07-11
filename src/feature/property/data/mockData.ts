import type { Property } from '../types/property';

export const mockProperties: Property[] = [
  {
    id: '1',
    name: '三井物産ビル',
    projectName: 'xxxxxxxxxxx計画',
    primaryUse: '住宅',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '直接',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '価格',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '2',
    name: '大手町パークビル...',
    projectName: 'xxxxxxxxxxx都市化...',
    primaryUse: '事務所',
    location: '東京都千代田区大手町...',
    personInCharge: '五十嵐な...',
    informationSource: '社内',
    status: 'reviewing',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '立地',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '3',
    name: '大手町ビル',
    projectName: 'xxxxxxxプロジェ...',
    primaryUse: '倉庫・工場',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '紹介',
    status: 'sold',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '他決',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '4',
    name: '新丸の内ビル',
    projectName: '－',
    primaryUse: '商業',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき2',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: 'その他',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '5',
    name: '三井物産ビル',
    projectName: '－',
    primaryUse: 'ホテル・旅館',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '6',
    name: '大手町パークビル...',
    projectName: 'xxxxxxxxxxx',
    primaryUse: '公共施設',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '7',
    name: '大手町ビル',
    projectName: 'xxxxxxxxxxx',
    primaryUse: '複合',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '8',
    name: '新丸の内ビル',
    projectName: 'xxxxxxxxxxx',
    primaryUse: 'その他',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '9',
    name: '三井物産ビル',
    projectName: 'xxxxxxxxxxx',
    primaryUse: '住宅',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
  {
    id: '10',
    name: '大手町パークビル...',
    projectName: 'xxxxxxxxxxx',
    primaryUse: '住宅',
    location: '東京都千代田区大手町...',
    personInCharge: '田中ゆうき',
    informationSource: '',
    status: 'pending',
    studyStartDate: '2025/12/10',
    negotiationPeriod: '無',
    purchaseDate: '2025/12/10',
    dropReason: '',
    inspectionIssues: '無',
    missingDocuments: '有',
  },
];

export const mockTotalCount = 230;

// 担当者リストをユニークに抽出
export const getUniquePersonsInCharge = (): string[] => {
  const allPersons = mockProperties.map((property) => property.personInCharge).filter(Boolean);
  return [...new Set(allPersons)].sort();
};

// 情報入手ルートリストをユニークに抽出
export const getUniqueInformationSources = (): string[] => {
  const allSources = mockProperties.map((property) => property.informationSource).filter(Boolean);
  const uniqueSources = [...new Set(allSources)].sort();
  // 空の選択肢も追加
  return ['', ...uniqueSources];
};

// ステータスリスト（定義済みの型に基づく）
export const getAvailableStatuses = (): Property['status'][] => {
  return ['pending', 'reviewing', 'approved', 'rejected', 'sold'];
};

// ドロップ理由リストをユニークに抽出
export const getUniqueDropReasons = (): string[] => {
  const allReasons = mockProperties.map((property) => property.dropReason).filter(Boolean);
  const uniqueReasons = [...new Set(allReasons)].sort();
  // 空の選択肢も追加
  return ['', ...uniqueReasons];
};
