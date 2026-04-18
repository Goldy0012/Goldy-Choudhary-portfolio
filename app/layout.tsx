import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Goldy choudhary — Portfolio",
  description: "Goldy choudhary's personal portfolio website. Showcasing projects, skills, and contact information.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white overflow-x-hidden`}>
        <div id="home"></div>
        {children}
      </body>
    </html>
  )
}



import './globals.css'