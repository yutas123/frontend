import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src='/next.svg'
          alt='Next.js logo'
          width={180}
          height={38}
          priority
          style={{ mixBlendMode: 'difference' }}
        />

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px' }}>
          <h2>ページ一覧</h2>

          <section>
            <h3>物件管理</h3>
            <ul>
              <li>
                <Link href='/propertys'>物件一覧</Link>
              </li>
              <li>
                <Link href='/propertys/search'>全文検索</Link>
              </li>
              <li>
                <Link href='/propertys/summary?property_id=1'>物件詳細｜概要 (サンプル)</Link>
              </li>
              <li>
                <Link href='/propertys/details?property_id=1'>物件詳細｜詳細 (サンプル)</Link>
              </li>
              <li>
                <Link href='/propertys/documents?property_id=1'>書類一覧 (サンプル)</Link>
              </li>
              <li>
                <Link href='/propertys/documents/details?property_id=1&document_id=1'>書類詳細 (サンプル)</Link>
              </li>
              <li>
                <Link href='/propertys/missing-documents?property_id=1'>不足書類一覧 (サンプル)</Link>
              </li>
              <li>
                <Link href='/propertys/risks?property_id=1'>リスク一覧 (サンプル)</Link>
              </li>
            </ul>
          </section>

          <section>
            <h3>ユーザー管理</h3>
            <ul>
              <li>
                <Link href='/user'>ユーザー情報</Link>
              </li>
              <li>
                <Link href='/user/details?user_id=1'>ユーザー詳細 (サンプル)</Link>
              </li>
            </ul>
          </section>

          <section>
            <h3>機能ページ</h3>
            <ul>
              <li>
                <Link href='/ai-assistant'>AIアシスタント</Link>
              </li>
              <li>
                <Link href='/notifications'>通知</Link>
              </li>
              <li>
                <Link href='/requesting-documents'>必要書類一覧</Link>
              </li>
              <li>
                <Link href='/tenant'>テナント管理</Link>
              </li>
            </ul>
          </section>

          <section>
            <h3>システムページ</h3>
            <ul>
              <li>
                <Link href='/mentainance'>メンテナンス</Link>
              </li>
              <li>
                <Link href='/unavailable'>ソーリーページ</Link>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
