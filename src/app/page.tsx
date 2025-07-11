'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { BasicInfoDialog } from '@/feature/basicInfoDialog/components/Dialog';
import styles from './page.module.css';

export default function Home() {
  const [dialogOpen, setDialogOpen] = React.useState(true);
  const [mode, setMode] = useState<'view' | 'edit' | null>('view');

  // TODO：APIからデータを取得
  const [data, setData] = React.useState({
    propertyName: '新宿ビルディング',
    projectName: '開発計画2025',
    owner: '佐藤',
    remarks: '備考なし',
    source: 2,
    status: 1,
    dropReason: 3,
    lastUpdated: new Date().toISOString(),
  });

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image className={styles.logo} src='/next.svg' alt='Next.js logo' width={180} height={38} priority />
        <ol>
          <li>
            Get started by editing <code>src/app/page.tsx</code>.
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <BasicInfoDialog
          open={dialogOpen}
          mode={mode}
          data={data}
          onClose={() => setDialogOpen(false)}
          onEdit={() => setMode('edit')}
          onCancelEdit={() => setMode('view')}
          onSave={(updated) => {
            setData({
              ...updated,
              lastUpdated: new Date().toISOString(),
            });
            setMode('view');
          }}
        />

        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href='https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app'
            target='_blank'
            rel='noopener noreferrer'
          >
            <Image className={styles.logo} src='/vercel.svg' alt='Vercel logomark' width={20} height={20} />
            Deploy now
          </a>
          <a
            href='https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app'
            target='_blank'
            rel='noopener noreferrer'
            className={styles.secondary}
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className={styles.footer}>
        <a
          href='https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app'
          target='_blank'
          rel='noopener noreferrer'
        >
          <Image aria-hidden src='/file.svg' alt='File icon' width={16} height={16} />
          Learn
        </a>
        <a
          href='https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app'
          target='_blank'
          rel='noopener noreferrer'
        >
          <Image aria-hidden src='/window.svg' alt='Window icon' width={16} height={16} />
          Examples
        </a>
        <a
          href='https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app'
          target='_blank'
          rel='noopener noreferrer'
        >
          <Image aria-hidden src='/globe.svg' alt='Globe icon' width={16} height={16} />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
