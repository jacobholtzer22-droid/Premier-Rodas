import type { Metadata } from 'next';
import Script from 'next/script';
import { DM_Sans, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import CallTracking from '@/components/CallTracking';
import { GOOGLE_ADS_ID } from '@/lib/analytics';
import { BUSINESS, SERVICE_AREAS } from '@/lib/content';

const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700'],
  variable: '--font-display',
});

const SITE_URL = 'https://www.rodaspremierlandscaping.com';

// Service-area business: no street address, geo, rating or review markup on purpose.
const LOCAL_BUSINESS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: '+16163378944',
  email: BUSINESS.email,
  image: `${SITE_URL}/images/gallery/rodas-404.jpg`,
  areaServed: SERVICE_AREAS.map((c) => ({ '@type': 'City', name: `${c}, MI` })),
  sameAs: [BUSINESS.facebook],
};

export const metadata: Metadata = {
  title: 'Landscaping, Lawn Maintenance & Snow Removal in Grand Rapids, MI | Rodas Premier',
  description:
    'Full-service landscaping, weekly lawn maintenance and snow and ice management for residential and commercial properties in Grand Rapids and West Michigan. Locally owned, licensed and insured.',
  metadataBase: new URL('https://www.rodaspremierlandscaping.com'),
  openGraph: {
    title: 'Rodas Premier Landscaping | Grand Rapids, MI',
    description:
      'Landscaping, lawn maintenance and snow and ice management for residential and commercial properties across Grand Rapids and West Michigan.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${bricolage.variable}`}>
      <head>
        <script defer src="https://www.alignandacquire.com/t/s/rodas-premier-lawn-snow-services-1780267646381.js"></script>
      </head>
      <body className="bg-paper font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
        />
        {/* Google Ads base tag (gtag) — loaded once, site-wide */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('js', new Date());
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>

        <NavBar />
        <main>{children}</main>
        <Footer />
        <CallTracking />
      </body>
    </html>
  );
}
