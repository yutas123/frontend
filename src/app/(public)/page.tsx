import Image from 'next/image';
import useBasePath from '@/shared/utils/hooks/useBasePath';
import styles from './page.module.css';

export default function Home() {
  const basePath = useBasePath();
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src={`${basePath}/next.svg`}
          alt='Next.js logo'
          width={180}
          height={38}
          priority
        />
      </main>
    </div>
  );
}
