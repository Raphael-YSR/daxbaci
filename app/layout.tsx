import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const customFont = localFont({
  src: [
    {
      path: "../public/fonts/custom-font-1.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/custom-font-2.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-custom",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Dax Baci - 2025 Public Trades",
  description: "Professional trading portfolio and performance tracker",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${customFont.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
