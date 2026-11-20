import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Portrait } from "@/components/Portrait";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description:
    "Write to Amit Dave: media and editors, government and institutions, schools and families, brands and collaborators.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      <section className="ph" data-tone="tint">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>
            Write to <em>me.</em>
          </h1>
          <p className="lede">A few lines about who you are and what you have in mind is enough.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="form-h">
        <div className="wrap g12 contact">
          <div className="a">
            <h2 id="form-h" className="sr-only">
              Enquiry form
            </h2>
            <ContactForm to={site.email} />
          </div>
          <aside className="b" aria-label="Direct contact">
            <Portrait />
            <div>
              <p className="eyebrow">Email</p>
              <a className="mail link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <div>
              <p className="eyebrow">Based in</p>
              <p>{site.location}</p>
            </div>
            <div>
              <p className="eyebrow">I hear from</p>
              <p className="muted">
                Editors and media houses, government and institutions, schools, parents and students, brands and
                collaborators.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
