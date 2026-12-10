import type { Metadata, Viewport } from "next";
import {
  Anek_Bangla,
  Hind_Siliguri,
  Noto_Sans,
  Noto_Sans_Bengali,
  Poppins,
} from "next/font/google";
import { brandColors } from "@/lib/brand";
import "./globals.css";
import "./landing.css";
import { AttributionCapture } from "@/components/attribution-capture";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StickyCta } from "@/components/sticky-cta";
import { ExitIntentLeadModal } from "@/components/exit-intent-lead-modal";
import { SiteJsonLd } from "@/components/site-jsonld";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { siteConfig } from "@/lib/site";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali"],
  weight: ["700"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["latin", "bengali"],
  weight: ["500", "600"],
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const defaultOgQuery = new URLSearchParams({
  title: siteConfig.name,
  label: "Community portal",
}).toString();

export const viewport: Viewport = {
  themeColor: brandColors.vermilionDeep,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  // Icons: app/icon.svg, favicon.ico, apple-icon.png (Rickshaw kit-c)
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.siteUrl,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: `/og?${defaultOgQuery}`,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [`/og?${defaultOgQuery}`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${notoSans.variable} ${anekBangla.variable} ${hindSiliguri.variable} ${notoSansBengali.variable} js h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg text-ink">
        {/* No-JS: keep motion targets visible when CSS assumes `.js` is present. */}
        <noscript>
          <style>{`.js .hero-reveal,.js .reveal-pending,.js .rb-reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:shadow-2"
        >
          Skip to content
        </a>
        <SiteJsonLd />
        <AttributionCapture />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <StickyCta />
        <ExitIntentLeadModal />
        <WhatsAppFab />
      </body>
    </html>
  );
}
