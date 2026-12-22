import type { Metadata } from "next";
import localFont from "next/font/local";

import Providers from "@/lib/providers";
import StyledComponentsRegistry from "@/lib/registry";
import "./globals.css";

const generalSans = localFont({
  src: "../fonts/GeneralSans-Variable.ttf",
  weight: "200 700",
  variable: "--font-general-sans",
});

export const metadata: Metadata = {
  title: "Taak Memo",
  description: "Apontamento de horas, reembolsos e horas extras.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={generalSans.variable}>
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
