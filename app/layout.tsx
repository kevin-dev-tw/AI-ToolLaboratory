import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/theme/theme';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import WelcomeDialog from '@/components/WelcomeDialog';
import './globals.css';

const outfit = localFont({
  src: '../public/fonts/outfit-latin.woff2',
  weight: '100 900',
  variable: '--font-outfit',
  display: 'swap',
});

const onest = localFont({
  src: '../public/fonts/onest-latin.woff2',
  weight: '100 900',
  variable: '--font-onest',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CURIUSAI - Find the Best AI Tools for Developers, Designers & Marketers',
  description: 'Save 80% time researching AI tools. Expert reviews of 100+ AI tools for coding, design, content creation, and marketing. Find the perfect AI tool for your work in minutes.',
  keywords: 'AI tools, artificial intelligence, AI software, developer tools, design tools, marketing AI, AI productivity, AI assistant, machine learning tools',
  verification: {
    google: 'ikA4eMUhLTjnxBSzCa1RpgmEg5SL_scysFac4hD4b-k',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${onest.variable}`}>
      <head>
        <meta name="google-adsense-account" content="ca-pub-7335462712833157" />
      </head>
      <body>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7335462712833157"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <main style={{ minHeight: 'calc(100vh - 200px)' }}>
              {children}
            </main>
            <Footer />
            <BackToTop />
            <WelcomeDialog />
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
