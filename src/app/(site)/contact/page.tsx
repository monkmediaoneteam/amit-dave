import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { PageHead } from "@/components/PageHead";
import { pageMeta } from "@/content/meta";
import { getDoc } from "@/lib/content";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description: "Write to Amit Dave about education, media, institutions and collaborations.",
  path: "/contact",
});

/** The one page that addresses the visitor directly. */
export default async function ContactPage() {
  const { site, topics } = await getDoc("site");
  return (
    <main id="main">
      <PageHead
        eyebrow="Contact"
        title="Write to Amit"
        standfirst="Whether you represent a government department, a newsroom, a school or a brand, Amit Dave reads every serious enquiry. Tell him who you are and what you have in mind."
      />

      <section className="section" aria-labelledby="form-h">
        <div className="wrap contact">
          <div>
            <h2 id="form-h" className="sr-only">
              Enquiry form
            </h2>
            <Suspense fallback={null}>
              <ContactForm to={site.email} topics={topics.map((t) => ({ key: t.key, label: t.title }))} />
            </Suspense>
          </div>
          <aside aria-label="Direct contact">
            <div>
              <p className="eyebrow">Email</p>
              <a className="contact-mail" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <div>
              <p className="eyebrow">Office</p>
              <p>{site.location}</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
