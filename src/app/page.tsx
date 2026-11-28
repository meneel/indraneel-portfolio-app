"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { spaceGrotesk, jetbrainsMono } from "./fonts";

const SG = spaceGrotesk.style.fontFamily;
const JM = jetbrainsMono.style.fontFamily;

function seg(p: number, a: number, b: number) {
  return Math.max(0, Math.min(1, (p - a) / (b - a)));
}

function runway() {
  return window.innerHeight * 1.6; // must match the 160vh spacer below
}

const headlinePrefix = "Production-ready AI systems, engineered for ";
const headlineEndings = [
  "the enterprise",
  "RAG at scale",
  "production LLM workloads",
  "agentic workflows",
  "multi-agent orchestration",
  "enterprise security",
  "regulated industries",
  "audit-grade compliance",
  "security-critical deployments",
];

const stats = [
  { value: "100+", label: "analyst roles automated" },
  { value: "₹2.9 Cr", label: "GTV lift on Forex flows" },
  { value: "~40%", label: "faster insight delivery" },
  { value: "60–70%", label: "less manual reporting" },
];

const projects = [
  {
    n: "01",
    title: "Enterprise Report Generation Platform",
    org: "Greychain AI · 2026 → present",
    description:
      "Lead engineer on a platform that writes 3,000–4,000 page audit reports on its own. It pulls PDFs, DOCX, Excel and images straight from SharePoint, maps them against an auto-extracted table of contents, then hands each section to its own LLM writer agent with the right reference material. Chapter-level validation, version control and section-scoped chat assistants mean it ships with almost no manual intervention.",
    note: "Replaced teams of 100+ analysts · multi-month cycles compressed to weeks · in production with 2 large auditing firms after penetration testing.",
    tags: ["RAG", "Multi-agent orchestration", "Microsoft Graph API", "FastAPI"],
    shot: "report builder — chapter validation view",
    visual: "report" as const,
  },
  {
    n: "02",
    title: "AlfaTRx — Biopharma Intelligence",
    org: "Anervea.AI · 2025",
    description:
      "An analytics chatbot that lets biopharma teams ask their data questions in plain English — NL-SQL, RAG and semantic search running underneath, answers streamed back over websockets with AI-generated Highcharts built in. UX decisions were grounded in user-psychology research, and adoption moved with it.",
    note: "~40% faster insight delivery · significant engagement gains after UX optimisation.",
    tags: ["NL-SQL", "Semantic search", "Websockets", "Langchain"],
    shot: "AlfaTRx chat with generated Highcharts",
    visual: "chat" as const,
  },
  {
    n: "03",
    title: "Care-Easy — Doctor’s AI Companion",
    org: "Anervea.AI · 2025",
    description:
      "Backend for a doctor-facing platform that watches patients in real time and writes its own reports — personalised diet plans, plain-language summaries, progress dashboards. NLP and LLM pipelines turn prescriptions, diagnostics and clinical notes into explanations patients can actually follow.",
    note: "60–70% less manual reporting for doctors · ≈3× better patient comprehension · hundreds of interactions per day.",
    tags: ["Generative AI", "spaCy / NLTK", "Real-time APIs"],
    shot: "patient dashboard with generated summary",
    visual: "dashboard" as const,
  },
  {
    n: "04",
    title: "aiaccountant.com — Financial Automation",
    org: "Karbon Card · 2024–2025",
    description:
      "An event-driven platform that reads a transaction and knows what it is — generative AI and RAG for categorisation and merchant understanding, backed by AWS ETL pipelines that turn raw Amazon and Walmart data into AI-ready structure.",
    note: "90% categorisation accuracy · 50× faster and cheaper processing · 80% better merchant clarity, 50% better data quality.",
    tags: ["Event-driven", "ETL · AWS", "CI/CD"],
    shot: "aiaccountant.com — AI transaction categorisation",
    visual: "transaction" as const,
  },
];

const sideProjects: {
  status: string;
  title: string;
  hook: string;
  body: string;
  credit?: string;
  tags: string[];
  href?: string;
}[] = [
  {
    status: "In development · Android",
    title: "Eddy",
    hook: "The reel you saved shows up when you open Zomato.",
    body: "Save links, screenshots and voice notes. AI works out what each one is for (visit, buy, do, learn) and brings it back at the moment you decide, inside the app where it's useful. An Ask agent uses tools for memory, lists, trip plans, weather and location, shows its steps live, and is guarded by a test suite that replays whole conversations.",
    tags: ["Flutter", "Supabase", "Gemini", "Agent tools"],
  },
  {
    status: "Shipped · Open source",
    title: "Fire TV Debloat",
    hook: "A fast, ad-free, Apple-TV-style Home for a 1 GB Fire TV Stick Lite, no root.",
    body: "A tiered debloat that can be undone in full (it only disables packages, never uninstalls), plus a modified launcher with a full-screen Featured screen of titles on your own apps, a glass dock, Continue watching and an Aurora screensaver. A Home-button hook hands off to it in about 2–3 s.",
    credit: "Launcher and hook are my forks of CleanYourTV (Gathin) and dumbtv, both MIT.",
    tags: ["Android", "ADB", "Java", "Shell"],
    href: "https://github.com/meneel/firetvdebloate",
  },
  {
    status: "Experiment · macOS",
    title: "Cue",
    hook: "Control your Mac with your voice.",
    body: "Streams speech to Deepgram, reads the app's controls from the macOS Accessibility tree, and lets TypeSafe's Jev choose the next action. It then re-reads the app to check the result before going on. It starts preparing an action before you finish speaking, and stops rather than repeat input it's unsure of.",
    tags: ["Swift", "Accessibility API", "Deepgram", "TypeSafe Jev"],
  },
  {
    status: "In design · macOS",
    title: "Lumen",
    hook: "A meeting copilot that never sends a bot to your call.",
    body: "Architecture for a native Mac assistant. It detects scheduled and impromptu meetings, transcribes on the device and keeps only text, and makes transcripts searchable alongside Gmail, Calendar, Drive and Slack through an agent loop. Nothing records unless you choose it.",
    tags: ["Swift", "On-device speech-to-text", "pgvector", "Claude API"],
  },
  {
    status: "Research · macOS",
    title: "LifeOS (working name)",
    hook: "Your memory, on your Mac, in files you own.",
    body: "Specs for a local memory layer every AI you use can read: a local MCP server, a Markdown copy of what it remembers, and a log of what left the Mac. Eight feasibility studies and user research done; the build hasn't started.",
    tags: ["MCP", "Local-first", "Product research"],
  },
  {
    status: "Write-up",
    title: "Windows games on Apple Silicon",
    hook: "DirectX 11 games on a fanless MacBook Air M4.",
    body: "A tested playbook for Heroic and Wine: which Wine version pairs with which graphics layer (DXVK, DXMT, Apple's Game Porting Toolkit), and how each mismatch fails.",
    tags: ["Wine", "DXVK", "Metal"],
  },
];

const experience = [
  {
    period: "Jan 2026 — Present",
    place: "Remote",
    title: "AI Engineer · Greychain AI",
    description:
      "Core technical decision-maker on the enterprise report-generation platform — built the ingestion, templating and validation layers end to end and shipped it to production with enterprise security controls. When a production database was lost and both internal recovery and AWS support came up empty, rebuilt ~80% of it from system logs.",
  },
  {
    period: "Jun 2025 — Dec 2025",
    place: "Pune, India",
    title: "AI/ML Engineer · Anervea.AI",
    description:
      "Led AlfaTRx end to end and built the Care-Easy backend alongside it. Designed the NLP + LLM pipelines that turn clinical documents into explainable summaries — in production, handling hundreds of patient interactions a day.",
  },
  {
    period: "Jul 2023 — Jun 2025",
    place: "Bengaluru, India",
    title: "Software Engineer I, AI/ML · Karbon Card",
    description:
      "Delivered aiaccountant.com and built scalable ETL on Python, SQL and AWS. Automated mission-critical Forex workflows with rule-based and ML systems — a ₹2.9 Cr GTV lift and ₹2L+ saved in API costs.",
  },
  {
    period: "Jun 2022 — Jun 2023",
    place: "Bengaluru, India",
    title: "Data Scientist Intern · Karbon Card",
    description:
      "Cut my teeth on the same ETL and analytics stack that later became aiaccountant.com — data pipelines, e-commerce integrations and early ML experiments that earned a full-time offer.",
  },
  {
    period: "Jan 2021 — Jun 2022",
    place: "Kolkata, India",
    title: "Software Developer Intern · Inspirigence Works",
    description:
      "First engineering role, shipping production software alongside a computer science degree — before moving into applied ML and AI.",
  },
];

const education = [
  {
    period: "2023 — 2026",
    place: "Distance",
    title: "MSc Computer Science, AI & Machine Learning · Woolf",
    description:
      "Specialising in Data Science & Analytics — deep learning, computer vision, distributed training, and the unglamorous but critical work of productionising ML systems. Completed alongside full-time work.",
  },
  {
    period: "2019 — 2023",
    place: "India",
    title: "B.Tech Computer Science (Hons), Minor in Finance · Lovely Professional University",
    description:
      "Computer science and engineering foundations, with a finance minor that later shaped the fintech and financial-automation work at Karbon Card.",
  },
];

const toolkit: { title: string; content: ReactNode }[] = [
  {
    title: "AI / LLM",
    content:
      "RAG · Graph-RAG · hybrid retrieval & reranking · multi-agent orchestration · tool-calling workflows · prompt engineering · MCP tools · Langchain / Langgraph / Langsmith · Hugging Face · Pinecone · ChromaDB · Neo4j · MLflow",
  },
  {
    title: "Engineering",
    content:
      "Python · FastAPI · Flask · Django · microservices · websockets · Docker · CI/CD · Pytest · SOLID & design patterns · AWS (Lambda, S3, RDS, EC2, ECS/ECR, Bedrock) · PostgreSQL · MongoDB · Redis · SQLAlchemy · ETL",
  },
  {
    title: "ML & Data",
    content:
      "MLOps · computer vision · supervised & unsupervised learning · time series · recommender systems · neural networks · statistics · document parsing & OCR · enterprise security and penetration testing",
  },
];

const diagramLabelStyle: CSSProperties = {
  font: `400 10px/1 ${JM}`,
  letterSpacing: ".08em",
  fill: "var(--textLight)",
};

function DocGlyph({ x, y, w = 26, h = 32 }: { x: number; y: number; w?: number; h?: number }) {
  const fold = 8;
  return (
    <g fill="none" stroke="var(--lineStrong)" strokeWidth={1.4}>
      <path d={`M${x} ${y} H${x + w - fold} L${x + w} ${y + fold} V${y + h} H${x} Z`} />
      <path d={`M${x + w - fold} ${y} V${y + fold} H${x + w}`} />
      <line x1={x + 5} y1={y + h - 12} x2={x + w - 5} y2={y + h - 12} />
      <line x1={x + 5} y1={y + h - 7} x2={x + w - 9} y2={y + h - 7} />
    </g>
  );
}

function ReportDiagram() {
  const docs = [
    { x: 34, y: 36 },
    { x: 34, y: 90 },
    { x: 34, y: 144 },
    { x: 34, y: 198 },
  ];
  const hub = { x: 156, y: 150 };
  return (
    <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      {docs.map((d) => (
        <g key={`${d.x}-${d.y}`}>
          <line x1={d.x + 26} y1={d.y + 16} x2={hub.x - 10} y2={hub.y} stroke="var(--line)" strokeWidth={1.2} />
          <DocGlyph x={d.x} y={d.y} />
        </g>
      ))}
      <circle cx={hub.x} cy={hub.y} r={9} fill="var(--bgLight)" stroke="var(--accentText)" strokeWidth={1.6} />
      <line x1={hub.x + 9} y1={hub.y} x2={244} y2={hub.y} stroke="var(--accentText)" strokeWidth={1.6} />

      <rect x={252} y={98} width={92} height={116} rx={4} fill="none" stroke="var(--line)" strokeWidth={1.3} />
      <rect x={260} y={90} width={92} height={116} rx={4} fill="none" stroke="var(--line)" strokeWidth={1.3} />
      <rect x={268} y={82} width={92} height={116} rx={4} fill="var(--bgLight)" stroke="var(--accentText)" strokeWidth={1.6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={280} y1={106 + i * 17} x2={340} y2={106 + i * 17} stroke="var(--line)" strokeWidth={1.3} />
      ))}

      <circle cx={362} cy={82} r={13} fill="var(--accentText)" />
      <path d="M356 82 l4 4 l8 -8" fill="none" stroke="var(--bgLight)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

      <text x={34} y={258} style={diagramLabelStyle}>PDF · DOCX · XLS · IMG</text>
      <text x={272} y={224} style={diagramLabelStyle}>REPORT</text>
    </svg>
  );
}

function ChatDiagram() {
  const bars = [18, 32, 25, 44, 30, 50, 37];
  return (
    <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <path
        d="M188 44 h148 a10 10 0 0 1 10 10 v32 a10 10 0 0 1 -10 10 h-114 l-22 18 l4 -18 h-16 a10 10 0 0 1 -10 -10 v-32 a10 10 0 0 1 10 -10 Z"
        fill="none"
        stroke="var(--lineStrong)"
        strokeWidth={1.4}
      />
      <line x1={206} y1={64} x2={318} y2={64} stroke="var(--lineStrong)" strokeWidth={1.4} />
      <line x1={206} y1={78} x2={278} y2={78} stroke="var(--lineStrong)" strokeWidth={1.4} />

      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={214 - i * 22} cy={122 + i * 9} r={2.2} fill="var(--accentText)" opacity={0.3 + i * 0.18} />
      ))}

      <path
        d="M48 150 h234 a12 12 0 0 1 12 12 v76 a12 12 0 0 1 -12 12 h-192 l-22 20 l4 -20 h-20 a12 12 0 0 1 -12 -12 v-76 a12 12 0 0 1 12 -12 Z"
        fill="var(--bgLight)"
        stroke="var(--accentText)"
        strokeWidth={1.6}
      />
      <line x1={64} y1={174} x2={232} y2={174} stroke="var(--line)" strokeWidth={1.3} />

      {bars.map((h, i) => (
        <rect key={i} x={64 + i * 26} y={240 - h} width={14} height={h} rx={2} fill={i === 5 ? "var(--accentText)" : "var(--line)"} />
      ))}
      <polyline
        points={bars.map((h, i) => `${64 + i * 26 + 7},${240 - h - 7}`).join(" ")}
        fill="none"
        stroke="var(--accentText)"
        strokeWidth={1.2}
        opacity={0.55}
      />
    </svg>
  );
}

function RecordGlyph({ x, y, w = 44, h = 26 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g fill="none" stroke="var(--lineStrong)" strokeWidth={1.4}>
      <rect x={x} y={y} width={w} height={h} rx={4} />
      <circle cx={x + 12} cy={y + h / 2} r={4} />
      <line x1={x + 22} y1={y + h / 2 - 4} x2={x + w - 6} y2={y + h / 2 - 4} />
      <line x1={x + 22} y1={y + h / 2 + 4} x2={x + w - 14} y2={y + h / 2 + 4} />
    </g>
  );
}

function TransactionDiagram() {
  const sources = [
    { x: 8, y: 40 },
    { x: 8, y: 108 },
    { x: 8, y: 176 },
  ];
  const hex = { x: 128, y: 150 };
  const hexPoints = "154,150 141,173 115,173 102,150 115,127 141,127";
  return (
    <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      {sources.map((s) => (
        <g key={`${s.x}-${s.y}`}>
          <line x1={s.x + 44} y1={s.y + 13} x2={102} y2={hex.y} stroke="var(--line)" strokeWidth={1.2} />
          <RecordGlyph x={s.x} y={s.y} />
        </g>
      ))}

      {/* merchant knowledge base feeding the model via RAG */}
      <ellipse cx={128} cy={42} rx={18} ry={6} fill="var(--bgLight)" stroke="var(--lineStrong)" strokeWidth={1.4} />
      <path d="M110 42 V62 A18 6 0 0 0 146 62 V42" fill="none" stroke="var(--lineStrong)" strokeWidth={1.4} />
      <line x1={128} y1={62} x2={128} y2={127} stroke="var(--line)" strokeWidth={1.2} strokeDasharray="3 3" />
      <text x={150} y={54} style={diagramLabelStyle}>MERCHANT KB</text>

      <polygon points={hexPoints} fill="var(--bgLight)" stroke="var(--accentText)" strokeWidth={1.6} />
      <circle cx={hex.x} cy={hex.y} r={4} fill="var(--accentText)" />

      <line x1={154} y1={hex.y} x2={164} y2={hex.y} stroke="var(--accentText)" strokeWidth={1.6} />
      <rect x={164} y={136} width={76} height={28} rx={14} fill="var(--bgLight)" stroke="var(--accentText)" strokeWidth={1.6} />

      <circle cx={232} cy={122} r={11} fill="var(--accentText)" />
      <path d="M227 122 l3 3 l7 -7" fill="none" stroke="var(--bgLight)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />

      {/* categorised transaction pushed out to accounting software */}
      <path d="M240 150 H266 M266 150 L300 116 M266 150 L300 184" fill="none" stroke="var(--line)" strokeWidth={1.2} />
      {[96, 164].map((ty) => (
        <g key={ty} fill="none" stroke="var(--lineStrong)" strokeWidth={1.4}>
          <rect x={300} y={ty} width={40} height={40} rx={6} />
          <line x1={308} y1={ty + 12} x2={332} y2={ty + 12} />
          <line x1={308} y1={ty + 20} x2={332} y2={ty + 20} />
          <line x1={308} y1={ty + 28} x2={324} y2={ty + 28} />
        </g>
      ))}

      <text x={8} y={258} style={diagramLabelStyle}>AMAZON · WALMART · BANK</text>
      <text x={160} y={192} style={diagramLabelStyle}>CATEGORY · 90%</text>
      <text x={288} y={258} style={diagramLabelStyle}>ZOHO · TALLY</text>
    </svg>
  );
}

function VitalsDiagram() {
  return (
    <svg viewBox="0 0 400 300" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <circle cx={40} cy={150} r={10} fill="var(--bgLight)" stroke="var(--lineStrong)" strokeWidth={1.6} />
      <polyline
        points="50,150 108,150 126,150 140,108 156,192 170,150 188,150 206,150 222,108 238,192 254,150 270,150 300,150"
        fill="none"
        stroke="var(--accentText)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x={314} y={104} width={62} height={84} rx={4} fill="var(--bgLight)" stroke="var(--line)" strokeWidth={1.3} />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={325} y1={128 + i * 16} x2={365} y2={128 + i * 16} stroke="var(--line)" strokeWidth={1.3} />
      ))}
      <circle cx={362} cy={108} r={9} fill="var(--accentText)" />
      <path d="M357 108 l3.5 3.5 l7 -7" fill="none" stroke="var(--bgLight)" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />

      <text x={40} y={216} style={diagramLabelStyle}>PATIENT</text>
      <text x={314} y={210} style={diagramLabelStyle}>SUMMARY</text>
    </svg>
  );
}

const tagStyle: CSSProperties = {
  padding: "7px 12px",
  border: "1px solid var(--lineStrong)",
  font: `400 12px/1 ${JM}`,
  color: "var(--textBody)",
};

const shotCardStyle: CSSProperties = {
  aspectRatio: "4/3",
  background: "var(--bgLight)",
  border: "1px solid var(--line)",
  overflow: "hidden",
  clipPath:
    "polygon(0 0,100% 0,100% calc(100% - 28px),calc(100% - 28px) 100%,0 100%)",
};

// isolated so its per-frame mouse tracking doesn't re-render the rest of the page
function ParallaxBlobs() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const latest = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      latest.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
      if (!raf.current) {
        raf.current = requestAnimationFrame(() => {
          setMouse(latest.current);
          raf.current = 0;
        });
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        inset: "-10% -30% 0 -20%",
        zIndex: 0,
        pointerEvents: "none",
        filter: "blur(90px)",
        opacity: 0.55,
        transform: `translate3d(${mouse.x * 28}px,${mouse.y * 20}px,0)`,
        transition: "transform 0.6s var(--ease)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "8%",
          top: "6%",
          width: "46vw",
          height: "46vw",
          borderRadius: "50%",
          background: "radial-gradient(circle at 40% 40%,var(--accent),transparent 68%)",
          animation: "blobA 22s var(--ease) infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "4%",
          top: "26%",
          width: "34vw",
          height: "34vw",
          borderRadius: "50%",
          background: "radial-gradient(circle at 60% 40%,oklch(60% 0.14 262),transparent 66%)",
          animation: "blobB 28s var(--ease) infinite",
        }}
      />
    </div>
  );
}

// isolated so its ~30ms-per-keystroke re-renders don't cascade into the whole page
function TypedHeadline({ onCompensationChange }: { onCompensationChange: (h: number) => void }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [typedHeight, setTypedHeight] = useState<number>();
  const [maxTypedHeight, setMaxTypedHeight] = useState<number>();
  const typedRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (typedRef.current) setTypedHeight(typedRef.current.scrollHeight);
  }, [typed]);

  useLayoutEffect(() => {
    if (!measureRef.current) return;
    const heights = Array.from(measureRef.current.children).map((c) => (c as HTMLElement).scrollHeight);
    setMaxTypedHeight(Math.max(...heights, 0));
  }, []);

  useEffect(() => {
    onCompensationChange(maxTypedHeight !== undefined ? Math.max(0, maxTypedHeight - (typedHeight ?? 0)) : 0);
  }, [typedHeight, maxTypedHeight, onCompensationChange]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(headlineEndings[0]);
      return;
    }
    const full = headlineEndings[phraseIdx];
    let delay = deleting ? 28 : 45;
    if (!deleting && typed === full) delay = 1500;
    else if (deleting && typed === "") delay = 300;
    const t = setTimeout(() => {
      if (!deleting && typed === full) {
        setDeleting(true);
      } else if (deleting && typed === "") {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % headlineEndings.length);
      } else {
        setTyped(full.slice(0, typed.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [typed, deleting, phraseIdx]);

  return (
    <div style={{ position: "relative", margin: "clamp(6px,1vw,14px) 0 0" }}>
      <div
        ref={measureRef}
        aria-hidden="true"
        style={{ position: "absolute", inset: "0 0 auto 0", visibility: "hidden", pointerEvents: "none" }}
      >
        {headlineEndings.map((e) => (
          <div key={e} style={{ font: `700 clamp(34px,8.6vw,116px)/1.02 ${SG}`, letterSpacing: "-.035em" }}>
            {e}
          </div>
        ))}
      </div>
      <div style={{ height: typedHeight, overflow: "hidden", transition: "height 0.25s var(--ease)" }}>
        <div ref={typedRef} style={{ font: `700 clamp(34px,8.6vw,116px)/1.02 ${SG}`, letterSpacing: "-.035em" }}>
          <span style={{ color: "var(--accentText)" }}>{typed}</span>
          <span className="caret" style={{ color: "var(--accentText)" }}>|</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [p, setP] = useState(0);
  const [open, setOpen] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [greeting, setGreeting] = useState("");
  const [spacerHeight, setSpacerHeight] = useState(0);

  useLayoutEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "light" || current === "dark") setTheme(current);
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good morning." : hour < 17 ? "Good afternoon." : "Good evening.");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  useEffect(() => {
    const sections = ["projects", "independent", "experience", "education", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setP((prev) => {
        const next = Math.min(1, window.scrollY / runway());
        return Math.abs(next - prev) > 0.004 ? next : prev;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(el);
    });

    // auto-play the intro (Hi there. -> name -> site) until the user interacts
    let cancelled = false;
    let autoTimer: ReturnType<typeof setTimeout>;
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const stop = () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, stop));
      clearTimeout(autoTimer);
    };

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      events.forEach((e) => window.addEventListener(e, stop, { passive: true }));

      const glide = (target: number, dur: number) =>
        new Promise<void>((resolve) => {
          const start = window.scrollY;
          const t0 = performance.now();
          const prevBehavior = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = "auto";
          const step = (now: number) => {
            if (cancelled) {
              document.documentElement.style.scrollBehavior = prevBehavior;
              return resolve();
            }
            const t = Math.min(1, (now - t0) / dur);
            const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            window.scrollTo(0, start + (target - start) * eased);
            if (t < 1) requestAnimationFrame(step);
            else {
              document.documentElement.style.scrollBehavior = prevBehavior;
              resolve();
            }
          };
          requestAnimationFrame(step);
        });
      const wait = (ms: number) =>
        new Promise<void>((resolve) => {
          autoTimer = setTimeout(resolve, ms);
        });

      (async () => {
        await wait(3000);
        if (cancelled || window.scrollY > 8) return stop();
        await glide(runway() * 0.55, 1100);
        if (cancelled) return;
        await wait(1000);
        if (cancelled) return;
        await glide(runway(), 1300);
        stop();
      })();
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      stop();
      io.disconnect();
    };
  }, []);

  const greetOut = seg(p, 0.14, 0.32);
  const nameIn = seg(p, 0.34, 0.52);
  const nameOut = seg(p, 0.72, 0.88);
  const lift = seg(p, 0.86, 1);
  const cueOpacity = Math.max(0, 1 - seg(p, 0.58, 0.74));
  const siteOpacity = lift;

  const curtainStyle: CSSProperties = {
    position: "fixed",
    inset: 0,
    zIndex: 60,
    overflow: "hidden",
    opacity: 1 - lift,
    transform: `scale(${1 - lift * 0.04})`,
    pointerEvents: lift > 0.5 ? "none" : "auto",
    visibility: p >= 1 ? "hidden" : "visible",
    willChange: "opacity,transform",
  };
  const greetStyle: CSSProperties = {
    position: "absolute",
    opacity: 1 - greetOut,
    transform: `translateY(${-greetOut * 40}px)`,
    filter: greetOut > 0 ? `blur(${greetOut * 8}px)` : "none",
  };
  const nameStyle: CSSProperties = {
    opacity: nameIn * (1 - nameOut),
    transform: `translateY(${(1 - nameIn) * 44 - nameOut * 30}px)`,
    filter: nameOut > 0 ? `blur(${nameOut * 6}px)` : "none",
    willChange: "transform,opacity",
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      {/* curtain / intro */}
      <div style={curtainStyle}>
        <div style={{ position: "absolute", inset: 0, background: "var(--bg)" }} />
        <div
          style={{
            position: "absolute",
            inset: "-15%",
            pointerEvents: "none",
            filter: "blur(120px)",
            opacity: 0.55,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "20%",
              top: "14%",
              width: "46vw",
              height: "46vw",
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 45% 45%,var(--accent),transparent 68%)",
              animation: "blobA 24s var(--ease) infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: "10%",
              bottom: "8%",
              width: "32vw",
              height: "32vw",
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 55% 45%,oklch(60% 0.14 262),transparent 66%)",
              animation: "blobB 30s var(--ease) infinite",
            }}
          />
        </div>
        <div
          style={{
            position: "relative",
            zIndex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 clamp(20px,6vw,80px)",
          }}
        >
          <div style={greetStyle}>
            <p
              style={{
                margin: 0,
                font: `700 clamp(38px,7vw,92px)/1.05 ${SG}`,
                letterSpacing: "-.03em",
              }}
            >
              Hi there.
            </p>
            <p
              style={{
                margin: "clamp(8px,1.2vw,14px) 0 0",
                font: `500 clamp(16px,2vw,26px)/1 ${SG}`,
                color: "var(--textLight)",
                opacity: greeting ? 1 : 0,
                transition: "opacity 0.4s var(--ease)",
              }}
            >
              {greeting || " "}
            </p>
          </div>
          <div style={nameStyle}>
            <p
              style={{
                margin: "0 0 clamp(10px,1.4vw,18px)",
                font: `500 clamp(16px,2vw,28px)/1 ${SG}`,
                letterSpacing: ".02em",
                color: "var(--textLight)",
              }}
            >
              I&apos;m
            </p>
            <h1
              style={{
                margin: 0,
                font: `700 clamp(30px,7.4vw,116px)/1.02 ${SG}`,
                letterSpacing: "-.04em",
                whiteSpace: "nowrap",
              }}
            >
              Indraneel Dutta
            </h1>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "clamp(28px,6vh,64px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            opacity: cueOpacity,
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 18,
              height: 28,
              border: "1px solid var(--lineStrong)",
              borderRadius: 10,
            }}
          />
          <p
            style={{
              margin: 0,
              font: `400 12px/1 ${JM}`,
              letterSpacing: ".24em",
              textTransform: "uppercase",
              color: "var(--textLight)",
              animation: "cue 2.4s var(--ease) infinite",
            }}
          >
            Scroll
          </p>
        </div>
      </div>

      {/* nav */}
      <nav
        className="site-nav"
        style={{
          opacity: siteOpacity,
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 0 32px",
          zIndex: 20,
          background: "linear-gradient(90deg,var(--bg) 60%,transparent)",
        }}
      >
        <a
          href="#top"
          style={{ display: "flex", alignItems: "flex-end", gap: 3 }}
        >
          <span style={{ font: `700 21px/1 ${SG}`, color: "var(--text)", letterSpacing: "-.035em" }}>id</span>
          <span style={{ width: 6, height: 6, background: "var(--accentText)", marginBottom: 2 }} />
        </a>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(16px,3vh,40px)" }}>
          {[
            { href: "#projects", label: "Projects" },
            { href: "#independent", label: "Independent" },
            { href: "#experience", label: "Experience" },
            { href: "#education", label: "Education" },
            { href: "#contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{
                font: `500 12px/1 ${JM}`,
                letterSpacing: ".28em",
                textTransform: "uppercase",
                padding: "4px 0",
                borderBottom: "3px solid transparent",
                writingMode: "vertical-lr",
                transform: "rotate(180deg)",
                color: activeSection === link.href.slice(1) ? "var(--text)" : undefined,
                borderBottomColor: activeSection === link.href.slice(1) ? "var(--accentText)" : undefined,
                transition: "color 0.3s var(--ease), border-color 0.3s var(--ease)",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="theme-toggle"
            style={{
              width: 34,
              height: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--lineStrong)",
              background: "transparent",
              color: "var(--accentText)",
              cursor: "pointer",
            }}
          >
            {theme === "dark" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="4.5" />
                <path d="M12 2v2.4M12 19.6V22M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2 12h2.4M19.6 12H22M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
              </svg>
            )}
          </button>
          <div className="nav-rule" style={{ width: 1, height: 48, background: "linear-gradient(var(--accent),transparent)" }} />
        </div>
      </nav>

      <main id="top" className="site-main" style={{ opacity: siteOpacity, padding: "0 clamp(16px,4vw,64px)" }}>
        <div aria-hidden="true" style={{ height: "160vh" }} />

        {/* hero */}
        <section style={{ position: "relative", maxWidth: 1096, margin: "0 auto", padding: "clamp(32px,6vh,64px) 0 0" }}>
          <ParallaxBlobs />
          <div data-reveal style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "clamp(12px,1.6vw,20px)", margin: "0 0 clamp(16px,2.4vw,32px)", flexWrap: "wrap" }}>
              <span style={{ width: "clamp(28px,4vw,56px)", height: 3, background: "var(--accentText)" }} />
              <p style={{ margin: 0, font: `500 clamp(15px,1.7vw,22px)/1.2 ${JM}`, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--accentText)" }}>
                AI Engineer
              </p>
              <p style={{ margin: 0, font: `500 clamp(13px,1.3vw,17px)/1.2 ${JM}`, letterSpacing: ".22em", textTransform: "uppercase", color: "var(--textLight)" }}>
                RAG · LLMs · Agentic systems
              </p>
            </div>
            <h1 style={{ margin: 0 }}>
              <div style={{ font: `700 clamp(32px,5.6vw,76px)/1.12 ${SG}`, letterSpacing: "-.025em", maxWidth: "22ch" }}>
                {headlinePrefix}
              </div>
              <TypedHeadline onCompensationChange={setSpacerHeight} />
            </h1>
            <p style={{ margin: "clamp(24px,3vw,40px) 0 0", maxWidth: "56ch", font: `400 clamp(16px,1.3vw,19px)/1.6 ${SG}`, color: "var(--textBody)" }}>
              4+ years shipping production RAG, LLM and agentic systems — turning 4,000-page audits, biopharma research and financial operations into work software does on its own.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: "clamp(28px,3.4vw,48px)" }}>
              <a
                href="#projects"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "16px 26px",
                  background: "var(--accentFill)",
                  color: "var(--onAccent)",
                  font: `500 15px/1 ${SG}`,
                  clipPath: "polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%)",
                }}
              >
                View projects →
              </a>
              <a
                href="mailto:meneel2000@outlook.com"
                className="btn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "16px 26px",
                  border: "2px solid var(--lineStrong)",
                  color: "var(--text)",
                  font: `500 15px/1 ${SG}`,
                }}
              >
                Get in touch
              </a>
            </div>
            <div
              style={{
                height: spacerHeight,
                transition: "height 0.25s var(--ease)",
              }}
            />
          </div>
          <div
            data-reveal
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(min(150px,100%),1fr))",
              gap: "clamp(16px,2vw,32px)",
              marginTop: "clamp(48px,6vw,96px)",
              paddingTop: 32,
              borderTop: "1px solid var(--line)",
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p style={{ margin: 0, font: `700 clamp(28px,3vw,40px)/1 ${SG}`, color: "var(--accentText)" }}>{s.value}</p>
                <p style={{ margin: "8px 0 0", font: `400 13px/1.5 ${JM}`, color: "var(--textLight)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* projects */}
        <section id="projects" style={{ maxWidth: 1096, margin: "0 auto", padding: "clamp(64px,10vw,128px) 0 0", scrollMarginTop: 40 }}>
          <p data-reveal style={{ margin: "0 0 clamp(32px,4vw,64px)", font: `500 12px/1 ${JM}`, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--textLight)" }}>
            01 — Selected work
          </p>

          {projects.map((project, i) => {
            const textFirst = i % 2 === 0;
            const text = (
              <div key={`${project.n}-text`}>
                <p style={{ margin: "0 0 20px", font: `700 clamp(40px,5vw,64px)/1 ${JM}`, color: "var(--ghost)" }}>{project.n}</p>
                <h2 style={{ margin: "0 0 20px", font: `700 clamp(28px,3.4vw,48px)/1.1 ${SG}`, letterSpacing: "-.025em", maxWidth: "22ch" }}>{project.title}</h2>
                <p style={{ margin: "0 0 12px", font: `500 13px/1 ${JM}`, color: "var(--accentText)" }}>{project.org}</p>
                <p style={{ margin: "0 0 24px", maxWidth: "52ch", font: `400 17px/1.6 ${SG}`, color: "var(--textBody)" }}>{project.description}</p>
                <p style={{ margin: "0 0 24px", font: `400 15px/1.6 ${SG}`, color: "var(--textLight)" }}>{project.note}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {project.tags.map((tag) => (
                    <span key={tag} style={tagStyle}>{tag}</span>
                  ))}
                </div>
              </div>
            );
            const shot = (
              <div key={`${project.n}-shot`} className="shot-card" style={shotCardStyle} role="img" aria-label={project.shot}>
                {project.visual === "report" ? (
                  <ReportDiagram />
                ) : project.visual === "chat" ? (
                  <ChatDiagram />
                ) : project.visual === "dashboard" ? (
                  <VitalsDiagram />
                ) : (
                  <TransactionDiagram />
                )}
              </div>
            );
            return (
              <div
                key={project.n}
                data-reveal
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))",
                  gap: "clamp(32px,5vw,80px)",
                  alignItems: "center",
                  paddingBottom: i === projects.length - 1 ? "clamp(32px,4vw,64px)" : "clamp(64px,9vw,128px)",
                }}
              >
                {textFirst ? [text, shot] : [shot, text]}
              </div>
            );
          })}
        </section>

        {/* independent work */}
        <section id="independent" style={{ maxWidth: 1096, margin: "0 auto", padding: "clamp(48px,7vw,96px) 0 0", scrollMarginTop: 40 }}>
          <p data-reveal style={{ margin: "0 0 clamp(32px,4vw,64px)", font: `500 12px/1 ${JM}`, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--textLight)" }}>
            02 — Independent work
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(400px,100%),1fr))", gap: "clamp(16px,2vw,24px)" }}>
            {sideProjects.map((sp) => (
              <article
                key={sp.title}
                data-reveal
                className="side-card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  padding: "clamp(24px,2.6vw,32px)",
                  background: "var(--bgLight)",
                  border: "1px solid var(--line)",
                  clipPath: "polygon(0 0,100% 0,100% calc(100% - 22px),calc(100% - 22px) 100%,0 100%)",
                }}
              >
                <p style={{ margin: 0, font: `500 11px/1.4 ${JM}`, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--accentText)" }}>
                  {sp.status}
                </p>
                <h3 style={{ margin: 0, font: `700 clamp(22px,2.2vw,28px)/1.15 ${SG}`, letterSpacing: "-.02em" }}>{sp.title}</h3>
                <p style={{ margin: 0, font: `500 17px/1.45 ${SG}`, color: "var(--text)" }}>{sp.hook}</p>
                <p style={{ margin: 0, font: `400 15px/1.6 ${SG}`, color: "var(--textBody)" }}>{sp.body}</p>
                {sp.credit && <p style={{ margin: 0, font: `400 13px/1.5 ${JM}`, color: "var(--textLight)" }}>{sp.credit}</p>}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto", paddingTop: 6 }}>
                  {sp.tags.map((tag) => (
                    <span key={tag} style={tagStyle}>{tag}</span>
                  ))}
                </div>
                {sp.href && (
                  <a
                    href={sp.href}
                    target="_blank"
                    rel="noopener"
                    style={{ alignSelf: "flex-start", font: `500 14px/1 ${JM}`, color: "var(--text)", borderBottom: "2px solid var(--accentText)", paddingBottom: 4 }}
                  >
                    View on GitHub ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* experience */}
        <section id="experience" style={{ maxWidth: 1096, margin: "0 auto", padding: "clamp(48px,7vw,96px) 0 0", scrollMarginTop: 40 }}>
          <p data-reveal style={{ margin: "0 0 clamp(32px,4vw,64px)", font: `500 12px/1 ${JM}`, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--textLight)" }}>
            03 — Experience
          </p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {experience.map((role, i) => (
              <div
                key={role.title}
                data-reveal
                className="exp-row"
                style={{
                  display: "grid",
                  gap: "clamp(20px,3vw,48px)",
                  padding: "clamp(24px,3vw,40px) 0",
                  borderTop: "1px solid var(--line)",
                  borderBottom: i === experience.length - 1 ? "1px solid var(--line)" : undefined,
                }}
              >
                <div>
                  <p style={{ margin: 0, font: `500 13px/1.5 ${JM}`, color: "var(--accentText)" }}>{role.period}</p>
                  <p style={{ margin: "8px 0 0", font: `400 14px/1.5 ${JM}`, color: "var(--textLight)" }}>{role.place}</p>
                </div>
                <div>
                  <h3 style={{ margin: 0, font: `700 clamp(22px,2.2vw,30px)/1.15 ${SG}`, letterSpacing: "-.02em" }}>{role.title}</h3>
                  <p style={{ margin: "14px 0 0", maxWidth: "60ch", font: `400 16px/1.6 ${SG}`, color: "var(--textBody)" }}>{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* education */}
        <section id="education" style={{ maxWidth: 1096, margin: "0 auto", padding: "clamp(48px,7vw,96px) 0 0", scrollMarginTop: 40 }}>
          <p data-reveal style={{ margin: "0 0 clamp(32px,4vw,64px)", font: `500 12px/1 ${JM}`, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--textLight)" }}>
            04 — Education
          </p>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {education.map((role, i) => (
              <div
                key={role.title}
                data-reveal
                className="exp-row"
                style={{
                  display: "grid",
                  gap: "clamp(20px,3vw,48px)",
                  padding: "clamp(24px,3vw,40px) 0",
                  borderTop: "1px solid var(--line)",
                  borderBottom: i === education.length - 1 ? "1px solid var(--line)" : undefined,
                }}
              >
                <div>
                  <p style={{ margin: 0, font: `500 13px/1.5 ${JM}`, color: "var(--accentText)" }}>{role.period}</p>
                  <p style={{ margin: "8px 0 0", font: `400 14px/1.5 ${JM}`, color: "var(--textLight)" }}>{role.place}</p>
                </div>
                <div>
                  <h3 style={{ margin: 0, font: `700 clamp(22px,2.2vw,30px)/1.15 ${SG}`, letterSpacing: "-.02em" }}>{role.title}</h3>
                  <p style={{ margin: "14px 0 0", maxWidth: "60ch", font: `400 16px/1.6 ${SG}`, color: "var(--textBody)" }}>{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* toolkit */}
        <section style={{ maxWidth: 1096, margin: "0 auto", padding: "clamp(48px,7vw,96px) 0 0" }}>
          <p data-reveal style={{ margin: "0 0 clamp(32px,4vw,64px)", font: `500 12px/1 ${JM}`, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--textLight)" }}>
            05 — Toolkit
          </p>
          <div data-reveal style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
            {toolkit.map((item, i) => (
              <div
                key={item.title}
                style={{
                  borderTop: "1px solid var(--line)",
                  borderBottom: i === toolkit.length - 1 ? "1px solid var(--line)" : undefined,
                }}
              >
                <div
                  onClick={() => setOpen((cur) => (cur === i ? -1 : i))}
                  className="toolkit-row"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                    padding: "clamp(20px,2.4vw,28px) 0",
                    cursor: "pointer",
                  }}
                >
                  <h4 style={{ margin: 0, font: `700 clamp(20px,2.2vw,28px)/1.2 ${SG}`, letterSpacing: "-.02em" }}>{item.title}</h4>
                  <span
                    style={{
                      flex: "none",
                      width: 34,
                      height: 34,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid var(--lineStrong)",
                      font: `400 18px/1 ${SG}`,
                      color: "var(--accentText)",
                    }}
                  >
                    {open === i ? "–" : "+"}
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateRows: open === i ? "1fr" : "0fr",
                    transition: "grid-template-rows 0.35s var(--ease)",
                  }}
                >
                  <div style={{ overflow: "hidden" }}>
                    <p style={{ margin: 0, padding: "0 0 clamp(24px,3vw,32px)", maxWidth: "62ch", font: `400 16px/1.9 ${SG}`, color: "var(--textBody)" }}>
                      {item.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section id="contact" style={{ maxWidth: 1096, margin: "0 auto", padding: "clamp(64px,10vw,128px) 0 clamp(48px,6vw,96px)", scrollMarginTop: 40 }}>
          <p data-reveal style={{ margin: "0 0 clamp(24px,3vw,40px)", font: `500 12px/1 ${JM}`, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--textLight)" }}>
            06 — Contact
          </p>
          <h2 data-reveal style={{ margin: 0, font: `700 clamp(34px,6vw,84px)/1.05 ${SG}`, letterSpacing: "-.03em", maxWidth: "18ch" }}>
            Building something ambitious with AI?
          </h2>
          <div data-reveal style={{ display: "flex", flexWrap: "wrap", gap: "clamp(16px,3vw,48px)", alignItems: "center", marginTop: "clamp(32px,4vw,56px)" }}>
            <a
              href="mailto:meneel2000@outlook.com"
              className="btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "18px 30px",
                background: "var(--accentFill)",
                color: "var(--onAccent)",
                font: `500 16px/1 ${SG}`,
                clipPath: "polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)",
              }}
            >
              meneel2000@outlook.com
            </a>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 24, font: `400 15px/1 ${JM}` }}>
              <a href="https://www.linkedin.com/in/meneel/" target="_blank" rel="noopener" style={{ color: "var(--text)", borderBottom: "2px solid var(--accentText)", paddingBottom: 4 }}>
                LinkedIn
              </a>
              <a href="https://www.datascienceportfol.io/meneel" target="_blank" rel="noopener" style={{ color: "var(--text)", borderBottom: "2px solid var(--accentText)", paddingBottom: 4 }}>
                Portfolio
              </a>
              <a href="tel:+919878642191" style={{ color: "var(--textLight)" }}>
                +91 98786 42191
              </a>
            </div>
          </div>
          <p style={{ margin: "clamp(48px,7vw,96px) 0 0", paddingTop: 24, borderTop: "1px solid var(--line)", font: `400 13px/1.6 ${JM}`, color: "var(--textLight)" }}>
            Indraneel Dutta · AI Engineer · India — open to remote AI/ML engineering roles and consulting engagements
          </p>
        </section>
      </main>
    </div>
  );
}
