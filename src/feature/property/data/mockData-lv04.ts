// LV04: ステータス表示とフォーマット - 日付フィールド付きモックデータ

import type { Property } from '../types/property-lv04';

export const properties: Property[] = [
  {
    id: '1',
    name: '三井物産ビル',
    projectName: 'プロジェクトA',
    primaryUse: '住宅',
    location: '東京都千代田区大手町1-1-1',
    personInCharge: '田中ゆうき',
    status: 'pending',
    studyStartDate: '2025/01/10',
    purchaseDate: '2025/03/15'
  },
  {
    id: '2',
    name: '大手町パークビル',
    projectName: '都市開発計画B',
    primaryUse: '事務所',
    location: '東京都千代田区大手町2-2-2',
    personInCharge: '五十嵐なつき',
    status: 'reviewing',
    studyStartDate: '2025/02/01',
    purchaseDate: '-'
  },
  {
    id: '3',
    name: '大手町ビル',
    projectName: 'プロジェクトC',
    primaryUse: '倉庫・工場',
    location: '東京都千代田区大手町3-3-3',
    personInCharge: '田中ゆうき',
    status: 'sold',
    studyStartDate: '2024/12/01',
    purchaseDate: '2025/01/20'
  },
  {
    id: '4',
    name: '新丸の内ビル',
    projectName: '都市計画D',
    primaryUse: '商業',
    location: '東京都千代田区丸の内1-1-1',
    personInCharge: '佐藤たろう',
    status: 'approved',
    studyStartDate: '2025/01/05',
    purchaseDate: '2025/04/01'
  },
  {
    id: '5',
    name: '丸の内センタービル',
    projectName: 'プロジェクトE',
    primaryUse: 'ホテル・旅館',
    location: '東京都千代田区丸の内2-2-2',
    personInCharge: '田中ゆうき',
    status: 'rejected',
    studyStartDate: '2024/11/15',
    purchaseDate: '-'
  }
];