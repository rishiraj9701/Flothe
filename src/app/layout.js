import '../index.css'

export const metadata = {
  title: 'Flothe — Espresso & Bakes',
  description:
    'Small-batch specialty coffee brewed to order, paired with sea-salt cookies and dark fudge brownies baked fresh every morning at Flothe.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pacifico&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#FAF7F2] text-[#1C1917] selection:bg-[#4A0414]/15 selection:text-[#4A0414]">
        {children}
      </body>
    </html>
  )
}
