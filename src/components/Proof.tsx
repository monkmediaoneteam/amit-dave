import { visible } from "@/content/draft";
import { getDoc } from "@/lib/content";
import { ExtIcon } from "./ExtIcon";

/**
 * Recognition, press and testimonials. Each renders nothing, heading included,
 * while its data is empty. There are no "coming soon" states for proof.
 */
export async function RecognitionSection() {
  const { recognition, proofCopy } = await getDoc("proof");
  const items = recognition.filter((r) => visible(r.status));
  if (items.length === 0) return null;
  return (
    <section className="section" aria-labelledby="recognition-title">
      <div className="wrap">
        <h2 id="recognition-title" className="h2">
          {proofCopy.recognition.heading}
        </h2>
        <p className="lede sec-intro">{proofCopy.recognition.intro}</p>
        <ul className="rows">
          {items.map((r) => (
            <li key={`${r.title}-${r.year}`} data-confirm={r.status === "CONFIRM" ? "" : undefined}>
              <span className="rows-when">{r.year}</span>
              <span className="rows-what">
                <b>{r.title}</b>
                <span>
                  {r.conferredBy}
                  {r.note ? `. ${r.note}` : ""}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function PressSection() {
  const { press: all, proofCopy } = await getDoc("proof");
  const press = all.filter((p) => visible(p.status) && p.url);
  if (press.length === 0) return null;
  return (
    <section className="section" aria-labelledby="press-title">
      <div className="wrap">
        <h2 id="press-title" className="h2">
          {proofCopy.press.heading}
        </h2>
        <ul className="rows">
          {press.map((p) => (
            <li key={p.url}>
              <span className="rows-when">{p.outlet}</span>
              <span className="rows-what">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="press-link">
                  <b>{p.headline}</b> <ExtIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <span>
                  {p.language}
                  {p.date ? ` · ${p.date}` : ""}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export async function TestimonialsSection() {
  const { testimonials, proofCopy } = await getDoc("proof");
  const items = testimonials.filter((t) => t.consentOnFile);
  if (items.length === 0) return null;
  return (
    <section className="section" data-tone="tint" aria-labelledby="testimonials-title">
      <div className="wrap">
        <h2 id="testimonials-title" className="h2">
          {proofCopy.testimonials.heading}
        </h2>
        <ul className="quotes">
          {items.map((t) => (
            <li key={t.name}>
              <figure>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
