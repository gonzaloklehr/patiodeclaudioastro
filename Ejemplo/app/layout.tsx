import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "El Patio de Claudio - Salon de Fiestas con Pileta e Inflables.",
  description:
    "Reserva tu fiesta perfecta en nuestro quincho, con una hermosa piscina y emocionandes inflables. Ideal para cumpleaños, celebraciones y eventos especiales.",
  generator: "v0.app",
  verification: {
    google: "WRzkeInFNTf0-_26p-Rm-9wDaY2fiOHqOSwxG14Duuk",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>{children}</body>
    </html>
  )
}
