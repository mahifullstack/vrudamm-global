import type { Metadata } from 'next';
import '@/styles/tokens.css';
import '@/styles/global.css';
import '@/styles/components.css';
import '@/styles/admin.css';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'https://vrudamm-global.vercel.app').replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vrudamm Global | Premium Dehydrated Onion & Garlic Exporter',
    template: '%s',
  },
  description:
    'Naturally Sourced. Carefully Dehydrated. Globally Delivered. Vrudamm Global supplies export-grade dehydrated onion flakes, onion powder, garlic flakes, and garlic powder to international B2B buyers.',
  openGraph: {
    type: 'website',
    siteName: 'Vrudamm Global',
    title: 'Vrudamm Global | Premium Dehydrated Onion & Garlic Exporter',
    description:
      'Export-grade dehydrated onion flakes, onion powder, garlic flakes, and garlic powder for international food manufacturers and importers.',
    images: [{ url: '/images/hero-spices.jpg' }],
  },
  icons: {
    icon: '/images/vrundamm-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

