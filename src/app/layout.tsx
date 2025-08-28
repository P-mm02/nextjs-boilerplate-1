// src/app/layout.tsx
import '@/styles/globals.css'
import { Theme } from '@/lib/config'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        style={{
          ['--brand-primary' as any]: Theme.primary,
          ['--brand-bg' as any]: Theme.background,
          ['--brand-fg' as any]: Theme.foreground,
        }}
      >
        {children}
      </body>
    </html>
  )
}
