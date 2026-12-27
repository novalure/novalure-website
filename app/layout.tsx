import type { Metadata } from "next";
import { headers } from "next/headers";
import { Instrument_Serif, Montserrat, Source_Serif_4 } from "next/font/google";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";
import "./relaunch.css";

const siteUrl = getSiteUrl();
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap"
});
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-serif",
  display: "swap"
});
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-novalure-instrument",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "NovaLure",
  creator: "NovaLure",
  publisher: "NovaLure",
  title: {
    default: "NovaLure",
    template: "%s"
  },
  description: "New homes marketing for developers and estate agents in Ireland.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  openGraph: {
    type: "website",
    siteName: "NovaLure",
    images: [{ url: "/og-default.svg", width: 1200, height: 630, alt: "NovaLure markets new homes for developers and estate agents" }]
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const requestedLanguage = requestHeaders.get("x-novalure-document-language");
  const documentLanguage = requestedLanguage === "de-DE" || requestedLanguage === "es-ES" ? requestedLanguage : "en-GB";

  return (
    <html className={`${montserrat.variable} ${sourceSerif.variable} ${instrumentSerif.variable}`} lang={documentLanguage} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
