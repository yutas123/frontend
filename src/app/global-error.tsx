'use client';

import { Noto_Sans_JP } from 'next/font/google';
import { Head } from '@/modules/head';
import ReactQueryProvider from '@/shared/libs/react-query/components/ReactQuery';
import ThemeRegistry from '@/shared/ui/ThemeRegistry';
import { theme } from '@/shared/ui/theme';
import './globals.css';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import * as React from 'react';
import ErrorPage from '@/modules/common/Error/';
import { Navbar } from '@/modules/Navbar';
import Layout from '@/shared/ui/Layout';

const notoSansJP = Noto_Sans_JP({
  variable: '--font-noto-sans-jp',
  subsets: ['latin'],
});

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang='ja'>
      <Head>
        <title>不動産AI</title>
        <meta name='description' content='不動産AI' />
      </Head>
      <body className={`${notoSansJP.variable}`}>
        <ThemeRegistry theme={theme}>
          <ReactQueryProvider>
            <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale='ja'>
              <Layout navbar={<Navbar />}>
                <ErrorPage errorCode={error.message} reset={reset} />
              </Layout>
            </LocalizationProvider>
          </ReactQueryProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
