import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1>That page has left the campaign.</h1>
        <p className="lead">Head back to Bravos Media and keep exploring.</p>
        <div className="hero-actions">
          <Link className="btn warm" href="/">
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
