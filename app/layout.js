import './globals.css'

export const metadata = {
  title: 'Random Number Generator',
  description: 'Generate unique random numbers with a specified number of digits',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}
