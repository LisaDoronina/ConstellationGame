import { Amatic_SC } from 'next/font/google'
import './globals.css'
import { LangProvider, LangToggle } from './i18n'

const base = process.env.NEXT_PUBLIC_BASE_PATH

const amaticSc = Amatic_SC({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "700"],
  variable: "--font-amatic-sc",
});

export const metadata = {
  title: 'Созвездия — Игра',
  description: 'Игра в созвездия в стиле Cube Escape',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: `${base}/icon-light-32x32.png`,
        media: '(prefers-color-scheme: light)',
      },
      {
        url: `${base}/icon-dark-32x32.png`,
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: `${base}/icon.svg`,
        type: 'image/svg+xml',
      },
    ],
    apple: `${base}/apple-icon.png`,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className="dark">
      <body className={`${amaticSc.variable} font-sans antialiased`}>
        <LangProvider>
          <LangToggle />
          {children}
        </LangProvider>
      </body>
    </html>
  )
}
