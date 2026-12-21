import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Manrope, Playfair_Display } from 'next/font/google';
import './globals.css';
import ClientChrome from '@/components/layout/ClientChrome';
import AppToaster from '@/components/ui/AppToaster';
import FdProcessedIdSanitizer from '@/components/layout/FdProcessedIdSanitizer';
import ServerErrorSplash from '@/components/layout/ServerErrorSplash';
import { getCanonicalSiteUrl } from '@/lib/site-url';
import { THEME_STORAGE_KEY } from '@/lib/theme';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-playfair',
});

// Body/UI voice — a quiet geometric sans that stays readable at small sizes
// and in task surfaces (admin, checkout), while Playfair keeps the headings.
const manrope = Manrope({
  subsets: ['latin'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-manrope',
});

const canonicalSiteUrl = getCanonicalSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(canonicalSiteUrl),
  applicationName: 'Zhua Furniture',
  title: {
    default: 'Zhua Furniture — Premium Furniture, Curtains & Interior Design | South Africa',
    template: '%s | Zhua Furniture',
  },
  description: "South Africa's #1 home solutions platform. Shop premium furniture, custom curtains & blinds, professional interior design, and the ScentaRiva home & business fragrance collection. Delivered across all 9 provinces.",
  keywords: ['furniture South Africa', 'curtains', 'blinds', 'interior design', 'home decor', 'home fragrance', 'scent diffuser', 'Johannesburg furniture', 'Cape Town curtains'],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico?v=20260415', sizes: 'any' },
      { url: '/icon.png?v=20260415', type: 'image/png' },
    ],
    shortcut: [{ url: '/icon.png?v=20260415', type: 'image/png' }],
    apple: [{ url: '/apple-icon.png?v=20260415', type: 'image/png' }],
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'Zhua Furniture — Premium Furniture, Curtains & Interior Design',
    description: "Premium furniture, custom curtains & blinds, interior design and the ScentaRiva home & business fragrance collection.",
    type: 'website',
    locale: 'en_ZA',
    url: '/',
    siteName: 'Zhua Furniture',
    images: [
      {
        url: '/logo.jpg',
        width: 1024,
        height: 1024,
        alt: 'Zhua Furniture logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zhua Furniture — Premium Furniture, Curtains & Interior Design',
    description: "Premium furniture, custom curtains & blinds, interior design and the ScentaRiva home & business fragrance collection.",
    images: ['/logo.jpg'],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get(THEME_STORAGE_KEY)?.value;
  const themeMode = themeCookie === 'light' ? 'light' : 'dark';

  return (
    <html
      lang="en-ZA"
      data-theme={themeMode}
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <FdProcessedIdSanitizer />
        {/* Site is gated behind the error splash: the storefront stays
            rendered underneath but is removed from the pointer, focus and
            accessibility trees so nothing behind it can be reached. */}
        <div aria-hidden="true" inert>
          <AppToaster />
          <ClientChrome>{children}</ClientChrome>
        </div>
        <ServerErrorSplash />
      </body>
    </html>
  );
}