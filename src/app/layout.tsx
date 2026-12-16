import type { Metadata } from 'next';
import '../../styles/globals.scss';
import './globals.css';
import MainLayout from '@/components/layout/MainLayout/MainLayout';
import ThemeWrapper from '@/components/layout/ThemeWrapper';
import RevealOnScroll from '@/components/layout/RevealOnScroll/RevealOnScroll';

export const metadata: Metadata = {
  title: 'Primaflow: Websites und Automatisierung für kleine Betriebe',
  description:
    'Ich bin Roman aus Norddeutschland. Ich baue Websites und automatisiere Abläufe für kleine Betriebe. Projekte ansehen und Abläufe direkt ausprobieren.',
  metadataBase: new URL('https://primaflow.de'),
  alternates: { canonical: '/' },
  // Kept out of search engines until the Impressum is complete. Then set both to true.
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Primaflow: Weniger Handarbeit. Mehr Freiraum.',
    siteName: 'Primaflow',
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

// Only facts that are already visible on the page.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://primaflow.de/#website', url: 'https://primaflow.de/', name: 'Primaflow', inLanguage: 'de', publisher: { '@id': 'https://primaflow.de/#roman' } },
    { '@type': 'Person', '@id': 'https://primaflow.de/#roman', name: 'Roman', url: 'https://primaflow.de/', email: 'info@primaflow.de', knowsAbout: ['Web-Entwicklung', 'Workflow-Automatisierung', 'n8n', 'Next.js', 'Payload CMS', 'Self-Hosting'] },
  ],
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
        {/* A reload starts at the top again, also when the address still ends in #portfolio. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(performance.getEntriesByType('navigation')[0].type==='reload'){history.scrollRestoration='manual';if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);var t=function(){scrollTo({top:0,behavior:'instant'})};addEventListener('DOMContentLoaded',t);addEventListener('load',t)}}catch(e){}",
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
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
