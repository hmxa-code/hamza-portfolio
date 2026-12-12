import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Dev.dimension — Hamza Shahid | Full-Stack Developer & Systems Builder",
  description:
    "Portfolio of Hamza Shahid (Dev.dimension) — Full-stack developer building Next.js SaaS platforms, CRM/ERP workflows, Jamstack sites, and high-converting CMS & GoHighLevel funnels.",
  keywords: [
    "Hamza Shahid",
    "Dev.dimension",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "NestJS",
    "Node.js",
    "React Native",
    "WordPress",
    "GoHighLevel",
    "Karachi Developer",
  ],
  openGraph: {
    title: "Dev.dimension — Hamza Shahid | Full-Stack Developer",
    description:
      "Architecting production SaaS platforms, CRM workflows, Jamstack sites, and high-impact web experiences.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d14" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
