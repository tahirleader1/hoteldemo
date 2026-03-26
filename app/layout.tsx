import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfairDisplay = Playfair_Display({ subsets: ["latin"], variable: '--font-serif' });
const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL('https://monthimalayahotel.example'),
  title: 'Mont Himalaya Hotel - Reservation',
  description: "Mont Himalaya Hotel vous accueille avec des chambres climatisees, un restaurant-bar et des services 24h/24.",
  openGraph: {
    title: 'Mont Himalaya Hotel - Reservation',
    description:
      "Reservez votre sejour au Mont Himalaya Hotel avec des services fiables et un accueil chaleureux.",
    url: '/',
    siteName: 'Mont Himalaya Hotel',
    type: 'website',
    images: [
      {
        url: '/public-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Mont Himalaya Hotel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mont Himalaya Hotel - Reservation',
    description:
      "Reservez votre sejour au Mont Himalaya Hotel avec des services fiables et un accueil chaleureux.",
    images: ['/public-hero.jpg'],
  },
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
