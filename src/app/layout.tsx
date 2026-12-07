import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

import { Providers } from "@/components/providers"
import { Sidebar } from "@/components/layout"
import { Topbar } from "@/components/layout"
import { AuthProvider } from "@/components/auth-provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "ENGINEER OS — Think deeper. Design better. Build systems that scale.",
  description: "Personal software engineering mastery platform for competitive product-based roles.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <AuthProvider>
            <div className="flex flex-1">
              <Sidebar />
              <div className="flex flex-col flex-1 min-w-0">
                <Topbar user={{ email: undefined }} />
                <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                  {children}
                </main>
              </div>
            </div>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
