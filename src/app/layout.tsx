import { Noto_Sans_JP } from 'next/font/google';
import { Head } from '@/modules/head';
import { SnackbarProvider } from '@/modules/Snackbar/components';
import ReactQueryProvider from '@/shared/libs/react-query/components/ReactQuery';
import ThemeRegistry from '@/shared/ui/ThemeRegistry';
import { theme } from '@/shared/ui/theme';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  variable: '--font-noto-sans-jp',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <Head>
        <title>不動産AI</title>
        <meta name='description' content='不動産AI' />
      </Head>
      <body className={`${notoSansJP.variable}`}>
        <ThemeRegistry theme={theme}>
          <ReactQueryProvider>
            {' '}
            <SnackbarProvider>{children}</SnackbarProvider>
          </ReactQueryProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
