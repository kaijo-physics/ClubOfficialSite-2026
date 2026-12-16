import type { Metadata } from "next";
import { IBM_Plex_Sans_JP, IBM_Plex_Mono } from "next/font/google";

import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";

import { SITE_URL } from "@/lib/metadata";

import "./globals.css";

const ibmPlexSansJP = IBM_Plex_Sans_JP({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-jp",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${ibmPlexSansJP.variable} ${ibmPlexMono.variable} bg-canvas overscroll-y-none antialiased`}
    >
      <body className="bg-grid bg-canvas text-body flex min-h-screen flex-col font-sans">
        <SiteHeader />
        <main className="flex-1 sm:pb-24">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
