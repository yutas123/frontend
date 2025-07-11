import styles from './page.module.css';

// LV01: 超基礎版 - ハードコードされたデータと基本的なテーブル表示
export default function PropertysPage() {
  // ハードコードされた物件データ（3件のみ）
  const properties = [
    {
      id: '1',
      name: '三井物産ビル',
      primaryUse: '住宅',
      personInCharge: '田中ゆうき'
    },
    {
      id: '2',
      name: '大手町パークビル',
      primaryUse: '事務所',
      personInCharge: '五十嵐な'
    },
    {
      id: '3',
      name: '大手町ビル',
      primaryUse: '倉庫・工場',
      personInCharge: '田中ゆうき'
    }
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>物件一覧</h1>
      
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>物件名</th>
            <th className={styles.th}>主要用途</th>
            <th className={styles.th}>担当者名</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((property) => (
            <tr key={property.id} className={styles.tr}>
              <td className={styles.td}>{property.name}</td>
              <td className={styles.td}>{property.primaryUse}</td>
              <td className={styles.td}>{property.personInCharge}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
