import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="section notfound">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="h2" style={{ marginTop: 16 }}>
          This page <em>isn&rsquo;t here.</em>
        </h1>
        <Link href="/" className="text-link" style={{ marginTop: 24 }}>
          Back to the start <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
