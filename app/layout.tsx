import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SVU - Strategic Vision Unleashed',
  description: 'Strategic digital solutions for modern businesses. We deliver exceptional results through innovative strategies and cutting-edge technology.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
