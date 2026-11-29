import { DraftBanner } from "@/components/Draft";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildNav } from "@/content/site";
import { getDoc } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [{ site }, { articles }] = await Promise.all([getDoc("site"), getDoc("writing")]);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Providers>
        <DraftBanner />
        <SiteHeader nav={buildNav(articles.length > 0)} email={site.email} />
        {children}
        <SiteFooter />
      </Providers>
      <JsonLd />
    </>
  );
}
