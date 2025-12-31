"use client";

import * as React from "react";
import { Toaster } from "sonner";

import { ThemeProvider } from "./theme-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <Toaster richColors closeButton />
      {children}
    </ThemeProvider>
  );
}

