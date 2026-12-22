"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import GlobalStyle from "@global/styles/global";
import { ToastProvider } from "@components/DesignSystem/ds-Toast";

import { memoTheme } from "@/theme";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={memoTheme}>
      <GlobalStyle />
      <ToastProvider>{children}</ToastProvider>
    </ThemeProvider>
  );
}
