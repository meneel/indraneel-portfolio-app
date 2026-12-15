/* eslint-disable @next/next/no-html-link-for-pages -- full page loads preserve homepage interactions */
import type { Metadata } from "next";
import styles from "./resume.module.css";

const pdf = "/resume/indraneel-dutta-resume.pdf";

export const metadata: Metadata = {
  title: "Résumé | Indraneel Dutta",
  description: "View or download Indraneel Dutta’s résumé, dated 15 December 2026.",
  alternates: { canonical: "/resume" },
  openGraph: { title: "Résumé | Indraneel Dutta", description: "View or download the December 2026 résumé.", url: "/resume", type: "profile", images: ["/opengraph-image.jpg"] },
};

export default function Resume() {
  return (
    <main className={styles.resume}>
      <nav className={styles.back} aria-label="Portfolio">
        <a href="/">← Portfolio</a>
      </nav>
      <header>
        <p className={styles.eyebrow}>Résumé</p>
        <h1>Indraneel Dutta</h1>
        <p><time dateTime="2026-12-15">15 December 2026</time> · PDF · 2 pages</p>
      </header>
      <nav className={styles.actions} aria-label="Résumé actions">
        <a href={pdf}>View PDF <span aria-hidden="true">↗</span></a>
        <a className={styles.download} href={pdf} download="Indraneel-Dutta-Resume-2026-12-15.pdf">Download PDF <span aria-hidden="true">↓</span></a>
      </nav>
    </main>
  );
}
