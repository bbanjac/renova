import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import CookieBanner from "@/components/CookieBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteEffects from "@/components/SiteEffects";
import { GOOGLE_SITE_VERIFICATION, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: GOOGLE_SITE_VERIFICATION },
  icons: {
    icon: [{ url: "/assets/img/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/assets/img/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ECEDEF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  preload("/assets/fonts/inter-tight-latin-500-normal.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "",
  });

  return (
    <html lang="de-AT" className="no-js" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
      </head>
      <body>
        <a className="skip" href="#inhalt">
          Zum Inhalt springen
        </a>
        <CookieBanner />
        <Header />
        {children}
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
