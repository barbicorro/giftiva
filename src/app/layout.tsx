import type { Metadata, Viewport } from "next";
import { Caprasimo, Figtree } from "next/font/google";

import "@/shared/styles/globals.css";

import { Providers } from "./providers";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const caprasimo = Caprasimo({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caprasimo",
});

export const metadata: Metadata = {
  title: "Giftiva",
  description: "Armá tu lista y compartila con tus amigos.",
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: "Giftiva", statusBarStyle: "default" },
  other: {
    // El iPhone lee este nombre; Next solo agrega la versión sin "apple".
    "apple-mobile-web-app-capable": "yes",
    // Dark Reader mezclaría el color de cada persona con el de la marca.
    "darkreader-lock": "true",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // En Android, el teclado achica la pantalla y no tapa el botón de guardar.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${caprasimo.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
