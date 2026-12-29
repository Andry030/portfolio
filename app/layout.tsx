import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import { MotionConfig } from 'framer-motion';
import '../styles/globals.css';
import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import PageTransition from '@/components/PageTransition';

const THEME_INIT_SCRIPT = `(function(){try{var k='theme';var t=localStorage.getItem(k);var r=document.documentElement;if(t==='light'||t==='dark'){r.setAttribute('data-theme',t);}else{var d=window.matchMedia('(prefers-color-scheme: dark)').matches;r.setAttribute('data-theme',d?'dark':'light');}}catch(e){}})();`;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FCF8F4' },
    { media: '(prefers-color-scheme: dark)', color: '#141B28' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://andry.ink'),
  title: {
    default: 'Andrianaivo Noé — Full-Stack Developer | andry.ink()',
    template: '%s | andry.ink()',
  },
  description:
    'Portfolio and engineering wiki of Andrianaivo Noé, JavaScript Full-Stack Developer building scalable web apps with Next.js, NestJS, Node.js, and PostgreSQL.',
  keywords: [
    'Andrianaivo Noé',
    'andry.ink',
    'Full-Stack Developer',
    'Next.js',
    'NestJS',
    'Node.js',
    'TypeScript',
    'Madagascar',
  ],
  authors: [{ name: 'Andrianaivo Noé', url: 'https://andry.ink' }],
  icons: {
    icon: [
      {
        url: '/brand/logo-light.png',
        media: '(prefers-color-scheme: light)',
        type: 'image/png',
      },
      {
        url: '/brand/logo-dark.png',
        media: '(prefers-color-scheme: dark)',
        type: 'image/png',
      },
    ],
    apple: [
      {
        url: '/brand/logo-light.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/brand/logo-dark.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://andry.ink',
    siteName: 'andry.ink()',
    title: 'Andrianaivo Noé — Full-Stack Developer',
    description:
      'Code as a visual language. Projects, engineering notes, and wiki by Andrianaivo Noé.',
    images: [
      {
        url: '/brand/logo-dark.png',
        width: 2000,
        height: 2000,
        alt: 'andry.ink logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Andrianaivo Noé — Full-Stack Developer',
    description: 'Projects, engineering notes, and wiki by Andrianaivo Noé.',
    images: ['/brand/logo-dark.png'],
  },
  alternates: {
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Andrianaivo Noé',
              jobTitle: 'Full-Stack Developer',
              email: 'andrianaivonoe403@gmail.com',
              telephone: '+261344180507',
              url: 'https://andry.ink',
              sameAs: [
                'https://github.com/Andry030',
                'https://www.linkedin.com/in/andry-and-377354325',
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Fandriana',
                addressCountry: 'MG',
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-bg text-text">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          storageKey="theme"
        >
          <MotionConfig reducedMotion="user">
            <ScrollProgress />
            <Navbar />
            <div className="flex-1 flex flex-col">
              <PageTransition>{children}</PageTransition>
            </div>
          </MotionConfig>
        </ThemeProvider>
      </body>
    </html>
  );
}
