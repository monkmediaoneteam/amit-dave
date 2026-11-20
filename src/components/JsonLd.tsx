import { portrait, site } from "@/content/site";

/** Person + WebSite structured data. Only facts the sources agree on. */
export function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      url: site.url,
      image: `${site.url}${portrait.src}`,
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: "Rajkot", addressRegion: "Gujarat", addressCountry: "IN" },
      worksFor: { "@type": "Organization", name: "Nachiketa Schooling System", url: "https://nachiketaschoolingsystem.org" },
      affiliation: { "@type": "Organization", name: "Shree Sailaxmi Foundation", url: "https://sailaxmifoundation.com" },
      knowsLanguage: ["English", "Gujarati", "Hindi"],
    },
    { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, inLanguage: "en" },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
