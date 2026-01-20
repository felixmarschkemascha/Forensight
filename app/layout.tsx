import type { Metadata } from 'next'
import './globals.css'
import { StoreInitializer } from '@/components/StoreInitializer'

export const metadata: Metadata = {
  title: 'Forensight - Ideenarchiv',
  description: 'Ideenarchivierungstool im Stil eines Leichenschauhauses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body>
        <StoreInitializer />
        {children}
      </body>
    </html>
  )
}
