"use client";

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

import { ToastProvider } from "@/components/ui/toast"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem>
      <ToastProvider>{children}</ToastProvider>
    </NextThemesProvider>
  )
}
