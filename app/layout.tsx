import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: 'Lion Royal | Machines de Production Premium en Algérie',
  description: 'Leader algérien dans la fabrication et distribution de machines industrielles. Machines à glaces, pâtisserie, confiserie. Garantie totale, formation gratuite, service après-vente.',
  keywords: ['machines industrielles', 'Algérie', 'machine à glace', 'équipement professionnel', 'Lion Royal', 'Dar El Beïda'],
  authors: [{ name: 'Sidali Bedrane', url: 'mailto:ns_bedrnae@esi.dz' }],
  creator: 'Sidali Bedrane - Media.Software',
  openGraph: {
    type: 'website',
    locale: 'fr_DZ',
    url: 'https://lionroyal.dz',
    siteName: 'Lion Royal',
    title: 'Lion Royal | Machines de Production Premium',
    description: 'Leader algérien dans la fabrication et distribution de machines industrielles premium.',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/310749385_1783329305360090_4067890707739949693_n-SGVn0DVTShMs5Kqu1SXPCFMQe5h5KF.jpg',
        width: 1200,
        height: 630,
        alt: 'Lion Royal - Excellence Industrielle',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lion Royal | Machines de Production Premium',
    description: 'Leader algérien dans la fabrication et distribution de machines industrielles premium.',
  },
  icons: {
    icon: '/favicon.jpg',
    shortcut: '/favicon.jpg',
    apple: '/favicon.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#c87850' },
    { media: '(prefers-color-scheme: dark)', color: '#462878' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
