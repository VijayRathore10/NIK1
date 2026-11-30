import './globals.css';
import Script from 'next/script';
import { Inter, Barlow_Condensed, IBM_Plex_Mono } from 'next/font/google';
import { getSiteSettings } from '@/lib/data';
import {
  getSiteBaseUrl,
  sanitizeGaMeasurementId,
  sanitizeGoogleVerification,
} from '@/lib/validation';
import {
  CORE_KEYWORDS,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
} from '@/lib/seo';

export const revalidate = 300;

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const barlowCondensed = Barlow_Condensed({
  weight: ['500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-barlow-condensed',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
});

export async function generateMetadata() {
  const siteUrl = getSiteBaseUrl();
  const settings = await getSiteSettings().catch(() => ({}));

  const googleVerification =
    sanitizeGoogleVerification(settings?.googleSiteVerification) ||
    sanitizeGoogleVerification(process.env.GOOGLE_SITE_VERIFICATION) ||
    undefined;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: DEFAULT_SEO_TITLE,
      template: '%s | NIK EXPORTS',
    },
    description: DEFAULT_SEO_DESCRIPTION,
    keywords: CORE_KEYWORDS,
    alternates: {
      canonical: '/',
    },
    ...(googleVerification
      ? {
          verification: {
            google: googleVerification,
          },
        }
      : {}),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'NIK EXPORTS',
      title: DEFAULT_SEO_TITLE,
      description: DEFAULT_SEO_DESCRIPTION,
      url: siteUrl,
      images: [
        {
          url: OG_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: DEFAULT_SEO_TITLE,
      description: DEFAULT_SEO_DESCRIPTION,
      images: [OG_IMAGE_PATH],
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '32x32' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/site.webmanifest',
  };
}

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings().catch(() => ({}));
  const gaMeasurementId =
    sanitizeGaMeasurementId(settings?.gaMeasurementId) ||
    sanitizeGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) ||
    '';

  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlowCondensed.variable} ${ibmPlexMono.variable}`}
    >
      <body
        className="antialiased min-h-screen flex flex-col bg-[#F3F1EA] text-[#1A1F26]"
        suppressHydrationWarning
      >
        {children}

        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(gaMeasurementId)}, { anonymize_ip: true });`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
