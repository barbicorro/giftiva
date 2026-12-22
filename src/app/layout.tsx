import type { Metadata, Viewport } from "next";
import { Caprasimo, Figtree } from "next/font/google";

import { QueryProvider } from "@/shared/tanstack-query/query-provider";

import "@/shared/styles/globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const caprasimo = Caprasimo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caprasimo",
});

export const metadata: Metadata = {
  title: "Giftiva",
  description: "Lo que nos gustaría que nos regalen.",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Giftiva", statusBarStyle: "default" },
  // El iPhone lee este nombre; Next solo agrega la versión sin "apple".
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${caprasimo.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
