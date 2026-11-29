/* eslint-disable @next/next/no-html-link-for-pages -- full page loads on purpose: the homepage is static HTML whose /home.js runs once per document */
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found | Indraneel Dutta", robots: { index: false } };

// Plain <a> links: full page loads, so the homepage's script runs (see DocPage.tsx).
export default function NotFound() {
  return (
    <main className="wrap sub">
      <p className="kick">404</p>
      <h1>This page <em className="serif acc">isn’t here</em></h1>
      <p className="lede">The link may be old or mistyped. Everything I build and offer is one click away.</p>
      <ul className="ticks" style={{ marginTop: 28 }}>
        <li><a className="lnk" href="/">Go to the homepage <span className="ar" aria-hidden="true">→</span></a></li>
        <li><a className="lnk" href="/hire-freelance-ai-engineer">Hire a freelance AI engineer <span className="ar" aria-hidden="true">→</span></a></li>
        <li><a className="lnk" href="/#work">See the case studies <span className="ar" aria-hidden="true">→</span></a></li>
      </ul>
    </main>
  );
}