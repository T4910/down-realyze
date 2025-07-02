import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Realyze – Real-Time Real Estate Property Finder',
  description:
    'Stay ahead in the real estate market with Realyze, offering real-time updates on property listings to streamline your search for the perfect home or investment.',
  openGraph: {
    title: 'Realyze – Real-Time Real Estate Property Finder',
    description:
      'Stay ahead in the real estate market with Realyze, offering real-time updates on property listings to streamline your search for the perfect home or investment.',
    type: 'website',
    url: 'https://realyze.floo.com.ng', // replace with actual URL
    siteName: 'Realyze',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
