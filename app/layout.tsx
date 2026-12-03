import type { Metadata } from 'next'
import './globals.css'
import { LangProvider } from './lib/LangContext'

export const metadata: Metadata = {
  metadataBase: new URL('https://kayautosoumission.ca'),
  title: 'KayAutoSoumission',
  description: 'Vendez votre véhicule rapidement au Québec',
  icons: {
    icon: '/logo.png',
  },
  openGraph: {
    title: 'KayAutoSoumission',
    description: 'Vendez votre véhicule rapidement au Québec',
    url: 'https://kayautosoumission.ca',
    siteName: 'KayAutoSoumission',
    locale: 'fr_CA',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  )
}