import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { DraftBanner } from "@/components/Draft";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { showDraft } from "@/content/draft";
import { site } from "@/content/site";
import "./styles.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--f-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--f-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#131218",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · Amit Dave" },
  description: site.description,
  applicationName: "Amit Dave",
  authors: [{ name: site.name, url: site.url }],
  // A draft preview must never be indexed.
  robots: showDraft ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`} data-draft={showDraft ? "" : undefined}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Providers>
          <DraftBanner />
          <SiteHeader />
          {children}
          <SiteFooter />
        </Providers>
        <JsonLd />
      </body>
    </html>
  );
}
