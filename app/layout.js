import './globals.css'

export const metadata = {
  title: 'SuperAdmin Radio',
  description: 'Website de radio responsive',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
