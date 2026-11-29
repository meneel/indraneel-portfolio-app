import { readFileSync } from "node:fs";
import path from "node:path";
import Script from "next/script";
import { SITE, SITE_URL } from "./site";

// The page is the approved design prototype, rendered on the server as plain HTML so crawlers and
// answer engines read every word without running JavaScript. /home.js adds the interactions afterwards.
// ponytail: markup lives in home.html, not JSX; split into components if the page starts needing data.
const markup = readFileSync(path.join(process.cwd(), "src/app/home.html"), "utf8");

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE.name,
  url: SITE_URL,
  image: `${SITE_URL}/images/portrait.jpg`,
  jobTitle: "Freelance AI Engineer",
  description: SITE.description,
  email: `mailto:${SITE.email}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsLanguage: ["English", "Hindi", "Bengali"],
  worksFor: { "@type": "Organization", name: "Greychain AI" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Woolf", description: "MSc Computer Science, AI & Machine Learning (2023–2026)" },
    { "@type": "CollegeOrUniversity", name: "Lovely Professional University", description: "B.Tech Computer Science (Hons), Minor in Finance (2019–2023)" },
  ],
  knowsAbout: [
    "Retrieval-augmented generation (RAG)",
    "Large language models",
    "Multi-agent orchestration",
    "Agentic workflows",
    "NL-SQL",
    "Semantic search",
    "MLOps",
    "FastAPI",
    "AWS",
    "Python",
  ],
  sameAs: [SITE.links.linkedin, SITE.links.github, SITE.links.instagram, SITE.links.medium, SITE.links.dsPortfolio],
  makesOffer: [
    ["AI agents and automation", "Multi-agent workflows and tool-using agents that take real tasks end to end."],
    ["RAG and knowledge assistants", "Chat and search over documents and databases that answer with sources (RAG, semantic search, NL-SQL)."],
    ["Full product builds", "Complete web or mobile products from backend and APIs to deployment."],
    ["AI integration into existing software", "Categorisation, extraction, summaries and reporting added to existing products and workflows."],
  ].map(([name, description]) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, description, provider: { "@id": `${SITE_URL}/#person` } },
  })),
};

// Must match the visible Q&A section in home.html word for word.
const faq = [
  ["Do you take freelance AI projects?", "Yes. As a freelance AI engineer, I take on fixed-scope projects, monthly retainers, hourly or contract work, and full product builds, working remotely from India."],
  ["What can you build?", "AI agents and automations, RAG and knowledge assistants over your documents and data, AI features inside existing software, and complete web or mobile products from backend to launch."],
  ["Why hire a freelancer instead of an AI agency?", "You work directly with the senior engineer who designs and writes the software, so there is no hand-off between a sales team and a junior team. I have shipped production AI systems for audit firms, biopharma and fintech companies."],
  ["What does “clean software” mean in practice?", "Code your team can read and own: tested, documented and deployed for real, not a demo that only runs on my laptop. The report platform I led went to production with two large audit firms after penetration testing."],
  ["How do we start?", "Send a short note about what you want to build by email or WhatsApp. I am also open to the right full-time remote AI role."],
];

const projects = [
  ["Enterprise Report Generation Platform", "Multi-agent system that writes 3,000–4,000-page audit reports from SharePoint documents; in production with two large audit firms (Greychain AI)."],
  ["AlfaTRx — Biopharma Intelligence", "Plain-English analytics over biopharma data using NL-SQL, RAG and semantic search, with generated charts (Anervea.AI)."],
  ["Care-Easy — Doctor's AI Companion", "Backend that turns prescriptions, diagnostics and clinical notes into patient summaries and diet plans (Anervea.AI)."],
  ["aiaccountant.com — Financial Automation", "Event-driven transaction categorisation with generative AI and RAG on AWS ETL pipelines (Karbon Card)."],
  ["Eddy", "In development: an Android app that brings saved links, screenshots and voice notes back at the moment they are useful."],
  ["Cue", "Experiment: voice control for macOS using Deepgram, the Accessibility tree and TypeSafe's Jev."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE.name, publisher: { "@id": `${SITE_URL}/#person` } },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SITE.title,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      dateModified: "2026-11-28",
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@type": "ItemList",
      name: "Selected work by Indraneel Dutta",
      itemListElement: [
        ...projects.map(([name, description], i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name, description, creator: { "@id": `${SITE_URL}/#person` } },
        })),
        {
          "@type": "ListItem",
          position: projects.length + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: "Fire TV Debloat",
            description: "Open source: a fast, ad-free, Apple-TV-style Home for a 1 GB Fire TV Stick Lite, no root.",
            codeRepository: "https://github.com/meneel/firetvdebloate",
            creator: { "@id": `${SITE_URL}/#person` },
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: markup }} />
      <Script src="/home.js" strategy="afterInteractive" />
    </>
  );
}
