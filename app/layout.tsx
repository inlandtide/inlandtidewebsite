import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Zilla_Slab } from "next/font/google";
import JsonLd from "./components/JsonLd";
import LeadAttribution from "./components/LeadAttribution";
import { googleAnalyticsScript, metaPixelScript } from "./lib/analytics-tags";
import { defaultOgImage, localBusinessSchema, siteName, siteUrl, websiteSchema } from "./data/seo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const zilla = Zilla_Slab({
  subsets: ["latin"],
  preload: false,
  variable: "--font-zilla",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Moulding Saint Louis | Luxury Moulding & Finish Carpentry in St. Louis",
    template: "%s | Moulding Saint Louis",
  },
  description:
    "Custom moulding, wainscoting, cabinetry, built-ins and finish carpentry for St. Louis homes, with the architectural millwork capabilities of CKC Woodworks.",
  applicationName: siteName,
  keywords: [
    "Moulding Saint Louis",
    "St. Louis moulding",
    "finish carpentry St. Louis",
    "custom wainscoting St. Louis",
    "crown moulding St. Louis",
    "picture frame moulding St. Louis",
    "fireplace mantels St. Louis",
    "window and door casing St. Louis",
    "architectural wood finishes",
  ],
  // Canonical and indexing directives belong to real pages. Root defaults also
  // render on unmatched URLs, where Next.js supplies its own noindex 404.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Moulding Saint Louis | Luxury Moulding & Finish Carpentry in St. Louis",
    description:
      "Custom moulding, wainscoting, cabinetry, built-ins and finish carpentry for St. Louis homes, with the architectural millwork capabilities of CKC Woodworks.",
    siteName,
    images: [
      {
        url: defaultOgImage,
        width: 1800,
        height: 1200,
        alt: "Moulding Saint Louis architectural wood finishes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moulding Saint Louis | Luxury Moulding & Finish Carpentry",
    description:
      "Custom moulding, wainscoting, cabinetry, built-ins and finish carpentry for St. Louis homes, with the architectural millwork capabilities of CKC Woodworks.",
    images: [defaultOgImage],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${zilla.variable}`}>
      <body className="antialiased">
        <LeadAttribution
          chatGPTEnabled={process.env.VERCEL_ENV === "production" && !!process.env.CHATGPT_ADS_CONVERSION_KEY}
        />
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: metaPixelScript }}
        />
        {process.env.VERCEL_ENV === "production" && (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src="https://www.facebook.com/tr?id=3892771434365667&ev=PageView&noscript=1"
              alt=""
            />
          </noscript>
        )}
        <Script
          id="google-analytics-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: googleAnalyticsScript }}
        />
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        {children}
      </body>
    </html>
  );
}
