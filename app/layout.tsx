import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agile Poker Card',
  description: 'Planning poker tool for agile teams',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

