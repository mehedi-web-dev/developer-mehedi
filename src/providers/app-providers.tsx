"use client";

import * as React from "react";
import { ThemeProvider } from "./theme-provider";

export interface AppProvidersProps {
  children: React.ReactNode;
}

/**
 * Root Application Provider.
 * Combines NextThemes provider and global application contexts.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
