/* eslint-disable @next/next/no-html-link-for-pages -- full page loads on purpose: the homepage is static HTML whose /home.js runs once per document */
import Script from "next/script";
import type { Metadata } from "next";
import type { Doc, Item } from "./content";
import { readHomeMarkup } from "./home-markup";
import { SITE, SITE_URL } from "./site";

// The contact block is reused verbatim from the homepage so the two never drift.
function contactBlock() {
  const home = readHomeMarkup();
  const start = home.indexOf('<section class="contact"');
  return home.slice(start, home.indexOf("</section>", start) + "</section>".length);
}

// Theme toggle for subpages (the homepage's home.js does the same job there). Links between pages are plain
// <a> on purpose: full page loads, so this script and the homepage's /home.js always run.
const themeScript = `document.documentElement.classList.add('js');(function(){var r=document.documentElement,b=document.getElementById('theme');function l(){b.setAttribute('aria-label','Switch to '+(r.getAttribute('data-theme')==='light'?'dark':'light')+' theme')}l();b.addEventListener('click',function(){var t=r.getAttribute('data-theme')==='light'?'dark':'light';r.setAttribute('data-theme',t);try{localStorage.setItem('theme',t)}catch(e){}l()})})()`;

const shareImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Indraneel Dutta, AI engineer: portrait made of tiles above his name" };

export function docMetadata(d: Doc): Metadata {
  return {
    title: d.title,
    description: d.description,
    alternates: { canonical: d.path },
    // a page-level openGraph replaces the root one, so the share image has to be named again here
    openGraph: { type: d.kind === "article" ? "article" : "website", url: d.path, title: d.title, description: d.description, siteName: SITE.name, images: [shareImage] },
    twitter: { card: "summary_large_image", title: d.title, description: d.description, images: [shareImage] },
  };
}

function jsonLd(d: Doc) {
  const url = SITE_URL + d.path;
  const person = { "@id": `${SITE_URL}/#person` };
  const section = d.kind === "service" ? "Services" : d.kind === "case" ? "Work" : d.kind === "article" ? "Writing" : null;
  const crumbs = [{ name: SITE.name, item: SITE_URL }, ...(section ? [{ name: section, item: `${SITE_URL}/#${section === "Work" ? "work" : section === "Services" ? "services" : "independent"}` }] : []), { name: d.h1.join(""), item: url }];
  const graph: object[] = [
    { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE.name, url: SITE_URL },
    { "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })) },
  ];
  if (d.kind === "service") graph.push({ "@type": "Service", name: d.h1.join(""), description: d.description, url, provider: person, areaServed: "Worldwide", serviceType: d.h1.join("") });
  if (d.kind === "case" || d.kind === "article")
    graph.push({ "@type": d.kind === "article" ? "TechArticle" : "Article", headline: d.title, description: d.description, url, author: person, publisher: person, ...(d.published ? { datePublished: d.published } : { datePublished: "2026-11-28" }), mainEntityOfPage: url });
  if (d.kind === "hire") graph.push({ "@type": "WebPage", name: d.title, url, description: d.description, about: person });
  if (d.faq) graph.push({ "@type": "FAQPage", mainEntity: d.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
  return { "@context": "https://schema.org", "@graph": graph };
}

function Li({ it }: { it: Item }) {
  return typeof it === "string" ? <li>{it}</li> : <li><a href={it.href} className="lnk">{it.text} <span className="ar" aria-hidden="true">→</span></a></li>;
}

export function DocPage({ d }: { d: Doc }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(d)).replace(/</g, "\\u003c") }} />
      <header className="top scrolled solo">
        <div className="wrap">
          <a href="/" className="logo" aria-label="id. Indraneel Dutta, home">id<i></i></a>
          <nav className="nav" aria-label="Site">
            <a href="/#work">Work</a>
            <a href="/#services">Services</a>
            <a href="/hire-freelance-ai-engineer">Hire me</a>
            <a href="/#contact">Contact</a>
          </nav>
          <div className="end">
            <a href="#contact" className="pill"><span className="dot"></span>Available for freelance</a>
            <button type="button" className="tgl" id="theme" aria-label="Switch theme">
              <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
            </button>
          </div>
        </div>
      </header>
      <main className="wrap sub">
        <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span aria-hidden="true">/</span> <span>{d.h1.join("")}</span></nav>
        <p className="kick">{d.kicker}</p>
        <h1>{d.h1[0]}<em className="serif acc">{d.h1[1]}</em></h1>
        <p className="lede">{d.lede}</p>
        {d.glance && <dl className="glance">{d.glance.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {d.facts && <ul className="facts">{d.facts.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}</ul>}
        {d.stack && <ul className="tags">{d.stack.map((s) => <li key={s}>{s}</li>)}</ul>}
        {d.kind === "hire" && (
          <section className="blk" id="document-ai-pilot">
            <p className="kick">Paid pilot · Document AI</p>
            <h2>I fix document AI that works in demos but fails on real files.</h2>
            <p>We focus on one workflow and 20 representative, approved examples. I diagnose where it fails, fix the highest-impact issue, and hand over a before-and-after test set your team can rerun.</p>
            <p>Available remotely for 10–15 hours per week, evenings and weekends IST. Tell me about the problem first; please don’t send client files in your first message.</p>
            <div className="e-acts">
              <a className="btn" href={'mailto:meneel2000@outlook.com?subject=Document%20AI%20pilot&body=' + encodeURIComponent('Failing workflow: \n\nStack: \n\nWhat a good result would look like: ')}>Tell me what’s breaking <span aria-hidden="true">→</span></a>
              <a className="lnk" href="/work/alfatrx-biopharma-analytics">See AlfaTRx case study <span aria-hidden="true">→</span></a>
            </div>
          </section>
        )}
        {d.blocks.map((b) => (
          <section key={b.h} className="blk">
            <h2>{b.h}</h2>
            {b.p?.map((t) => <p key={t}>{t}</p>)}
            {b.table && (
              <div className="tbl"><table><thead><tr>{b.table[0].map((c) => <th key={c}>{c}</th>)}</tr></thead>
                <tbody>{b.table.slice(1).map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
            )}
            {b.code && <pre><code>{b.code}</code></pre>}
            {b.list && <ul className="ticks">{b.list.map((it, i) => <Li key={i} it={it} />)}</ul>}
            {b.steps && <ol className="steps">{b.steps.map((it, i) => <Li key={i} it={it} />)}</ol>}
          </section>
        ))}
        {d.faq && (
          <section className="blk">
            <h2>Questions</h2>
            {d.faq.map(([q, a]) => <div key={q} className="qa"><h3>{q}</h3><p>{a}</p></div>)}
          </section>
        )}
        {d.next && (
          <section className="blk">
            <h2>Next</h2>
            <ul className="ticks">{d.next.map((it) => <Li key={it.href} it={it} />)}</ul>
          </section>
        )}
        <div dangerouslySetInnerHTML={{ __html: contactBlock() }} />
        <footer><span>Indraneel Dutta · AI Engineer · India</span><a href="/">Back to the homepage ↑</a></footer>
      </main>
      <Script id="subpage-theme" strategy="afterInteractive">{themeScript}</Script>
    </>
  );
}
