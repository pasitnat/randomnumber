import './globals.css'

export const metadata = {
  title: 'Random Number & Password Generator',
  description: 'Generate unique random numbers or strong, customizable passwords',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}
