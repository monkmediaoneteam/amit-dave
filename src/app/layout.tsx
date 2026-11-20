import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import { EditorialFooter } from "@/components/EditorialFooter";
import { EditorialHeader } from "@/components/EditorialHeader";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { site } from "@/content/site";
import "./styles.css";

const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Amit Dave: journalism, storytelling, education", template: "%s · Amit Dave" },
  description: site.description,
  applicationName: "Amit Dave",
  authors: [{ name: site.name, url: site.url }],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Providers>
          <EditorialHeader />
          {children}
          <EditorialFooter />
        </Providers>
        <JsonLd />
      </body>
    </html>
  );
}
