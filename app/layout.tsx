import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Realyze, real-time property listings',
  description:
    'Realyze shows real estate listings as they update.',
  openGraph: {
    title: 'Realyze, real-time property listings',
    description:
      'Realyze shows real estate listings as they update.',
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
