import { Geist, Geist_Mono } from 'next/font/google';
import { Head } from '@/modules/head';
import ReactQueryProvider from '@/shared/libs/react-query/components/ReactQuery';
import ThemeRegistry from '@/shared/ui/ThemeRegistry';
import { theme } from '@/shared/ui/theme';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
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
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeRegistry theme={theme}>
          <ReactQueryProvider>{children}</ReactQueryProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
