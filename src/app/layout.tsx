import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Playfair_Display } from "next/font/google";
import { showDraft } from "@/content/draft";
import { site as siteDefaults } from "@/content/site";
import { getDoc } from "@/lib/content";
import "./styles.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--f-display",
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--f-serif",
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
  themeColor: "#163d6b",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getDoc("site");
  return {
    metadataBase: new URL(siteDefaults.url),
    title: { default: site.title, template: `%s · ${site.name}` },
    description: site.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: siteDefaults.url }],
    // A draft preview must never be indexed.
    robots: showDraft ? { index: false, follow: false } : { index: true, follow: true },
  };
}

/** Shell only. The public chrome is in (site)/layout.tsx; the admin panel has its own. */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${serif.variable} ${sans.variable}`}
      data-draft={showDraft ? "" : undefined}
    >
      <body>{children}</body>
    </html>
  );
}
