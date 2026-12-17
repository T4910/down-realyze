import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Realyze | Experimental website now live',
  description:
    'The new experimental Realyze is live. Try it at realyze.codej.studio, watch the original demo, and explore the source on GitHub.',
  openGraph: {
    title: 'Realyze | Experimental website now live',
    description:
      'The new experimental Realyze is live. Try it at realyze.codej.studio, watch the original demo, and explore the source on GitHub.',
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
