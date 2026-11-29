import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main">
      <section className="ph notfound" data-tone="night">
        <div className="wrap">
          <p className="eyebrow">404</p>
          <h1>This page isn&rsquo;t here.</h1>
          <p className="hero-links">
            <Link href="/" className="btn">
              Back to the start
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
