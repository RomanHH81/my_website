import type { Metadata } from 'next';
import '../../styles/globals.scss';
import './globals.css';
import MainLayout from '@/components/layout/MainLayout/MainLayout';
import ThemeWrapper from '@/components/layout/ThemeWrapper';
import RevealOnScroll from '@/components/layout/RevealOnScroll/RevealOnScroll';

export const metadata: Metadata = {
  title: 'Primaflow — Roman. Websites & Automatisierung.',
  description:
    'Ich bin Roman aus Escheburg bei Hamburg. Ich entwickle Websites und verbinde Abläufe für kleine Betriebe. Entdecke meine Projekte und Automationskonzepte.',
  metadataBase: new URL('https://primaflow.de'),
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Primaflow — Automatisierung & digitale Lösungen',
    description:
      'Websites, Automatisierung und eigene Infrastruktur. Projekte und Ideen von Roman aus Norddeutschland.',
    type: 'website',
    locale: 'de_DE',
    url: 'https://primaflow.de',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html:
              "try{var m=localStorage.getItem('theme');if(m==='light'||m==='dark')document.documentElement.dataset.mode=m}catch(e){}",
          }}
        />
      </head>
      <body>
        <ThemeWrapper>
          <MainLayout>{children}</MainLayout>
          <RevealOnScroll />
        </ThemeWrapper>
      </body>
    </html>
  );
}
