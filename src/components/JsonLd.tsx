import { getDoc } from "@/lib/content";

/**
 * Person + WebSite structured data. Only confirmed fields: `alumniOf` and
 * `sameAs` are left out until the degree and the profiles are confirmed.
 */
export async function JsonLd() {
  const { site } = await getDoc("site");
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      url: site.url,
      image: `${site.url}/images/amit-dave-portrait.jpg`,
      jobTitle: "Campus Director",
      worksFor: {
        "@type": "EducationalOrganization",
        name: "Nachiketa Schooling System",
        url: "https://nachiketaschoolingsystem.org",
      },
      affiliation: [{ "@type": "NGO", name: "Shree Sailaxmi Foundation", url: "https://sailaxmifoundation.com" }],
      address: { "@type": "PostalAddress", addressLocality: "Rajkot", addressRegion: "Gujarat", addressCountry: "IN" },
      knowsLanguage: ["Gujarati", "Hindi", "English"],
    },
    { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, inLanguage: "en-IN" },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
