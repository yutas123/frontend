import styles from './page.module.css';

export default function Propertys() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Properties</h1>
        <p className={styles.description}>
          物件情報を管理するページです。
        </p>
      </main>
    </div>
  );
}