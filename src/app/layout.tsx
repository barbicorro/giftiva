import type { Metadata, Viewport } from "next";
import { Figtree, Nunito, Poppins } from "next/font/google";

import { APP_DESCRIPTION, APP_NAME } from "@/shared/brand";

import "@/shared/styles/globals.css";

import { Providers } from "./providers.component";
import { ServiceWorker } from "./service-worker.component";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-poppins",
});
/** Solo para el nombre en el logo. */
const nunito = Nunito({
  subsets: ["latin"],
  weight: "900",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
  robots: { index: false, follow: false },
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "default" },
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
  // En Android, el teclado achica la pantalla y no tapa el botón de guardar.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${figtree.variable} ${poppins.variable} ${nunito.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Providers>{children}</Providers>
        <ServiceWorker />
      </body>
    </html>
  );
}
