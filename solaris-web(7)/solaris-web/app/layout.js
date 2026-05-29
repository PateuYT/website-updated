import './globals.css'

export const metadata = {
  title: 'Solaris — Client Panel',
  description: 'Manage your Solaris licenses',
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
