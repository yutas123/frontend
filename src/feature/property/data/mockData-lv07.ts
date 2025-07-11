// LV07: ページネーション - より多くのモックデータ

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
  },
  {
    id: '6',
    name: '虎ノ門ヒルズ',
    projectName: 'プロジェクトF',
    primaryUse: '事務所',
    location: '東京都港区虎ノ門1-1-1',
    personInCharge: '佐藤たろう',
    status: 'pending',
    studyStartDate: '2025/02/15',
    purchaseDate: '2025/05/01'
  },
  {
    id: '7',
    name: '六本木ヒルズ',
    projectName: 'プロジェクトG',
    primaryUse: '複合',
    location: '東京都港区六本木6-6-6',
    personInCharge: '鈴木みどり',
    status: 'reviewing',
    studyStartDate: '2025/01/20',
    purchaseDate: '-'
  },
  {
    id: '8',
    name: '表参道ヒルズ',
    projectName: 'プロジェクトH',
    primaryUse: '商業',
    location: '東京都渋谷区神宮前4-4-4',
    personInCharge: '高橋あきら',
    status: 'approved',
    studyStartDate: '2024/12/20',
    purchaseDate: '2025/03/30'
  },
  {
    id: '9',
    name: '恵比寿ガーデンプレイス',
    projectName: 'プロジェクトI',
    primaryUse: '複合',
    location: '東京都渋谷区恵比寿4-4-4',
    personInCharge: '山田しんじ',
    status: 'sold',
    studyStartDate: '2024/10/01',
    purchaseDate: '2025/01/15'
  },
  {
    id: '10',
    name: '品川インターシティ',
    projectName: 'プロジェクトJ',
    primaryUse: '事務所',
    location: '東京都港区港南2-2-2',
    personInCharge: '佐藤たろう',
    status: 'pending',
    studyStartDate: '2025/02/10',
    purchaseDate: '2025/06/01'
  },
  {
    id: '11',
    name: '汐留シティセンター',
    projectName: 'プロジェクトK',
    primaryUse: '事務所',
    location: '東京都港区東新橋1-1-1',
    personInCharge: '田中ゆうき',
    status: 'reviewing',
    studyStartDate: '2025/01/25',
    purchaseDate: '-'
  },
  {
    id: '12',
    name: 'アークヒルズ',
    projectName: 'プロジェクトL',
    primaryUse: '複合',
    location: '東京都港区赤坂1-1-1',
    personInCharge: '五十嵐なつき',
    status: 'pending',
    studyStartDate: '2025/03/01',
    purchaseDate: '2025/07/01'
  },
  {
    id: '13',
    name: '新宿パークタワー',
    projectName: 'プロジェクトM',
    primaryUse: '事務所',
    location: '東京都新宿区西新宿3-3-3',
    personInCharge: '山田しんじ',
    status: 'approved',
    studyStartDate: '2024/11/10',
    purchaseDate: '2025/02/28'
  },
  {
    id: '14',
    name: '池袋サンシャインシティ',
    projectName: 'プロジェクトN',
    primaryUse: '複合',
    location: '東京都豊島区東池袋3-3-3',
    personInCharge: '高橋あきら',
    status: 'rejected',
    studyStartDate: '2024/09/15',
    purchaseDate: '-'
  },
  {
    id: '15',
    name: '渋谷スカイ',
    projectName: 'プロジェクトO',
    primaryUse: '商業',
    location: '東京都渋谷区渋谷2-2-2',
    personInCharge: '鈴木みどり',
    status: 'sold',
    studyStartDate: '2024/08/01',
    purchaseDate: '2024/12/25'
  },
  {
    id: '16',
    name: '銀座プレイス',
    projectName: 'プロジェクトP',
    primaryUse: '商業',
    location: '東京都中央区銀座5-5-5',
    personInCharge: '田中ゆうき',
    status: 'pending',
    studyStartDate: '2025/03/10',
    purchaseDate: '2025/08/01'
  },
  {
    id: '17',
    name: '有楽町マリオン',
    projectName: 'プロジェクトQ',
    primaryUse: '複合',
    location: '東京都千代田区有楽町2-2-2',
    personInCharge: '佐藤たろう',
    status: 'reviewing',
    studyStartDate: '2025/02/20',
    purchaseDate: '-'
  },
  {
    id: '18',
    name: '東京ミッドタウン',
    projectName: 'プロジェクトR',
    primaryUse: '複合',
    location: '東京都港区赤坂9-9-9',
    personInCharge: '山田しんじ',
    status: 'approved',
    studyStartDate: '2024/10/20',
    purchaseDate: '2025/04/15'
  },
  {
    id: '19',
    name: '日本橋高島屋',
    projectName: 'プロジェクトS',
    primaryUse: '商業',
    location: '東京都中央区日本橋2-2-2',
    personInCharge: '高橋あきら',
    status: 'pending',
    studyStartDate: '2025/04/01',
    purchaseDate: '2025/09/01'
  },
  {
    id: '20',
    name: '秋葉原UDX',
    projectName: 'プロジェクトT',
    primaryUse: '事務所',
    location: '東京都千代田区外神田4-4-4',
    personInCharge: '鈴木みどり',
    status: 'sold',
    studyStartDate: '2024/07/10',
    purchaseDate: '2024/11/30'
  },
  {
    id: '21',
    name: '上野の森美術館',
    projectName: 'プロジェクトU',
    primaryUse: '公共施設',
    location: '東京都台東区上野公園1-1-1',
    personInCharge: '田中ゆうき',
    status: 'rejected',
    studyStartDate: '2024/06/01',
    purchaseDate: '-'
  },
  {
    id: '22',
    name: '浅草文化観光センター',
    projectName: 'プロジェクトV',
    primaryUse: '公共施設',
    location: '東京都台東区雷門2-2-2',
    personInCharge: '五十嵐なつき',
    status: 'pending',
    studyStartDate: '2025/04/15',
    purchaseDate: '2025/10/01'
  }
];