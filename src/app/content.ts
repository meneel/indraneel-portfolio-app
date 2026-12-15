// Copy for the subpages (hire, services, case studies, write-up). Each page targets one kind of search.
// Facts here must match the homepage (home.html); numbers come from the case files and experience rows.

export type Item = string | { text: string; href: string };
export type Block = { h: string; p?: string[]; list?: Item[]; steps?: Item[]; table?: string[][]; code?: string };
export type Doc = {
  path: string;
  title: string; // <title>, keep under ~60 characters
  description: string; // meta description, keep under ~155 characters
  kicker: string;
  h1: [string, string]; // plain part, accent part
  lede: string;
  facts?: [string, string][];
  glance?: [string, string][]; // case studies: who it was for, role, timeline
  stack?: string[];
  blocks: Block[];
  faq?: [string, string][];
  next?: { text: string; href: string }[];
  kind: "service" | "case" | "article" | "hire";
  published?: string;
};

const work = {
  report: { text: "Enterprise Report Generation Platform (case study)", href: "/work/report-generation-platform" },
  alfatrx: { text: "AlfaTRx biopharma analytics (case study)", href: "/work/alfatrx-biopharma-analytics" },
  care: { text: "Care-Easy clinical AI backend (case study)", href: "/work/care-easy-clinical-ai" },
  aiacc: { text: "aiaccountant.com transaction categorisation (case study)", href: "/work/aiaccountant-transaction-categorisation" },
};
const svc = {
  agents: { text: "AI agent development", href: "/services/ai-agent-development" },
  rag: { text: "RAG development", href: "/services/rag-development" },
  product: { text: "Full product development", href: "/services/full-product-development" },
  integ: { text: "AI integration into existing software", href: "/services/ai-integration" },
  hire: { text: "Hire a freelance AI engineer", href: "/hire-freelance-ai-engineer" },
};

const engagements: Item[] = [
  "Fixed-scope project: when you know what you want built. We agree the scope first, then I deliver it.",
  "Monthly retainer: when the work is ongoing, such as new features, improvements and upkeep on a live product.",
  "Hourly or contract: when your team needs an extra AI engineer, or a second opinion on a design.",
  "Full product build: when you have the idea and need someone to take it from zero to launch.",
];

export const HIRE: Doc = {
  path: "/hire-freelance-ai-engineer",
  kind: "hire",
  title: "Hire a Freelance AI Engineer in India | Indraneel Dutta",
  description:
    "Hire a freelance AI engineer with 4+ years shipping production AI: agents, RAG assistants and full products. Fixed-scope, retainer or hourly, from India.",
  kicker: "Freelance AI engineer · Remote from India",
  h1: ["Hire a freelance ", "AI engineer"],
  lede:
    "I’m Indraneel Dutta, an AI engineer in India. I design, build and ship production AI software for startups and businesses: agents, RAG assistants, automations and complete products. You work with me directly, from the first note to deployment.",
  facts: [
    ["4+ yrs", "shipping AI to production"],
    ["Reports", "document-based drafting"],
    ["2", "large audit firms in production"],
    ["AlfaTRx", "biopharma analytics"],
  ],
  blocks: [
    {
      h: "What you can hire me for",
      list: [
        { text: "AI agents and automation: multi-agent workflows that take a task end to end", href: svc.agents.href },
        { text: "RAG and knowledge assistants: answers from your own documents and data, with sources", href: svc.rag.href },
        { text: "AI inside existing software: categorisation, extraction, summaries and reporting", href: svc.integ.href },
        { text: "Full product builds: web or mobile app, backend and APIs, through to deployment", href: svc.product.href },
      ],
    },
    {
      h: "Why hire a freelancer instead of an AI agency",
      p: [
        "You work directly with the senior engineer who designs and writes the software, so there is no hand-off between a sales team and a junior team. Decisions are made by the person who will build them, and you can ask that person anything at any point.",
        "I have shipped production AI systems for audit firms, biopharma and fintech companies. The report platform I led went to production with two large audit firms after penetration testing. I also lead technical hiring for AI and Python roles, so I know what separates engineers who can build with AI from those who only talk about it.",
      ],
    },
    { h: "Ways to work together", list: engagements },
    {
      h: "How a project runs",
      steps: [
        "You send a short note about what you want to build, by email or WhatsApp.",
        "We talk it through and agree what will be built, how we will know it works, and what it costs.",
        "I build it in small steps you can try as they land, not one big reveal at the end.",
        "It ships to production with tests and documentation, as code your team can read and own.",
        "Then you take it over, or I stay on a retainer for features and upkeep.",
      ],
    },
    { h: "Proof from production", list: [work.report, work.alfatrx, work.care, work.aiacc] },
  ],
  faq: [
    [
      "What kind of AI engineer are you?",
      "A hands-on one. I build LLM applications end to end: multi-agent systems, retrieval-augmented generation (RAG), NL-SQL and semantic search, plus the backend, data pipelines and deployment around them.",
    ],
    [
      "What is your usual stack?",
      "Python, LangGraph, LangChain and LangSmith, FastAPI, AWS (Bedrock, Lambda, ECS and S3), PostgreSQL with pgvector, Pinecone or ChromaDB, Redis, and Neo4j for graph RAG, shipped with Docker, CI/CD and pytest. For apps, Flutter and Swift.",
    ],
    ["Which languages do you work in?", "English for all project work. I also speak Hindi and Bengali."],
    [
      "Can you join an AI project that is already underway?",
      "Yes. I can add AI features to software you already run, extend an existing system, or review a design as a second opinion on an hourly basis.",
    ],
  ],
  next: [svc.agents, svc.rag],
};

export const SERVICES: Doc[] = [
  {
    path: "/services/ai-agent-development",
    kind: "service",
    title: "AI Agent Development Services | Indraneel Dutta",
    description:
      "Freelance AI agent development: multi-agent workflows that read your documents, call your tools and APIs, and check their own output. Built for production.",
    kicker: "Service · AI agents & automation",
    h1: ["AI agent ", "development"],
    lede:
      "Agents that take a task end to end. I build multi-agent workflows that read your documents, call your tools and APIs, and check their own output before a person sees it, then deploy them as systems that run every day.",
    stack: ["Python", "LangGraph", "LangSmith", "AWS Bedrock", "FastAPI", "MCP"],
    blocks: [
      {
        h: "What you get",
        list: [
          "Workflows across several agents and tools, each with one clear job",
          "Checks on the output before it reaches people",
          "A system deployed and running, not a demo",
          "Tool-calling workflows wired to your systems, including MCP tools",
          "Tracing that shows what each agent did and why, so failures can be found and fixed",
        ],
      },
      {
        h: "A good fit when",
        list: [
          "A team spends weeks assembling documents or reports from many sources",
          "A process follows known steps but needs judgement at each one",
          "You have tried a single prompt and it falls apart on long or messy inputs",
        ],
      },
      {
        h: "How I build agents",
        p: [
          "I split the work into small agents with narrow responsibilities, and keep the control flow in code rather than letting one model decide everything. Each agent gets only the material it needs, and the output is validated before the next step uses it.",
          "That is how the report platform I led works: it maps source documents against a table of contents and hands each section to its own writer agent with the right reference material, then validates chapter by chapter.",
        ],
      },
      { h: "Proof", p: ["Document-based report drafting automated by the multi-agent platform I led. It writes 3,000–4,000-page audit reports and runs in production at two large audit firms, after penetration testing."], list: [work.report] },
    ],
    next: [svc.rag, svc.hire],
  },
  {
    path: "/services/rag-development",
    kind: "service",
    title: "RAG Developer — Chat With Your Data | Indraneel Dutta",
    description:
      "Freelance RAG developer: chat and search over your documents and databases that answer in plain English and cite sources. NL-SQL, semantic search.",
    kicker: "Service · RAG & knowledge assistants",
    h1: ["RAG ", "development"],
    lede:
      "Answers from your own data, with sources. I build chat and search over your documents and databases, so your team asks in plain English and gets an answer it can check.",
    stack: ["LangChain", "pgvector", "Pinecone / ChromaDB", "Neo4j", "FastAPI", "Websockets"],
    blocks: [
      {
        h: "What you get",
        list: [
          "Chat and semantic search over your documents",
          "Plain-English questions turned into SQL over your databases",
          "Answers that cite where they came from",
          "Streaming responses, and charts where a number needs one",
        ],
      },
      {
        h: "A good fit when",
        list: [
          "Analysts spend their day answering the same data questions for other teams",
          "Knowledge lives in PDFs, SharePoint folders and wikis nobody can search well",
          "You need answers people can verify, not confident guesses",
        ],
      },
      {
        h: "How I build RAG systems",
        p: [
          "Retrieval quality decides answer quality, so most of the work goes into document parsing (including OCR for scans and images), chunking and search: hybrid retrieval with reranking, vector stores such as pgvector, Pinecone or ChromaDB, graph RAG with Neo4j where relationships matter, and NL-SQL when the answer lives in a database rather than a document.",
          "On AlfaTRx, biopharma teams ask their data questions in plain English; NL-SQL, RAG and semantic search run underneath, and answers stream back over websockets with generated charts.",
        ],
      },
      { h: "Proof", p: ["Biopharma teams can ask questions in plain English across structured data and documents."], list: [work.alfatrx, work.report] },
    ],
    next: [svc.agents, svc.hire],
  },
  {
    path: "/services/ai-integration",
    kind: "service",
    title: "AI Integration Services for Your Software | Indraneel Dutta",
    description:
      "Add AI to the software you already run: categorisation, data extraction, summaries and automated reporting, built into your current product, data and APIs.",
    kicker: "Service · AI inside existing software",
    h1: ["AI integration ", "services"],
    lede:
      "AI in the software you already run. I add categorisation, extraction, summaries and reporting to an existing product or workflow, working on your existing data and APIs rather than a rebuild.",
    stack: ["Python", "FastAPI", "AWS Lambda", "PostgreSQL", "ETL"],
    blocks: [
      {
        h: "What you get",
        list: [
          "Categorisation and data extraction",
          "Summaries and automated reporting",
          "AI built into your current product and APIs",
          "Pipelines that turn raw data into AI-ready structure",
        ],
      },
      {
        h: "A good fit when",
        list: [
          "People hand-label transactions, tickets or documents every day",
          "Reports are compiled by hand from data you already have",
          "You want AI in the product without stopping the roadmap for a rewrite",
        ],
      },
      {
        h: "How I integrate AI",
        p: [
          "I start from the data you already have and the place in the product where a decision is made, then add the smallest AI step that improves it, with a way to measure accuracy before and after.",
          "As a founding engineer at AI Accountant, I built the systems behind aiaccountant.com: generative AI and RAG for categorisation and merchant understanding, on AWS ETL pipelines that turn raw Amazon and Walmart data into structure. At Anervea.AI, NLP and LLM pipelines turn prescriptions, diagnostics and clinical notes into summaries patients can follow.",
        ],
      },
      { h: "Proof", p: ["Transaction categorisation and merchant understanding on aiaccountant.com. At Karbon Card, automated Forex workflows added ₹2.9 Cr in GTV."], list: [work.aiacc, work.care] },
    ],
    next: [svc.product, svc.hire],
  },
  {
    path: "/services/full-product-development",
    kind: "service",
    title: "AI Product Development, Idea to Launch | Indraneel Dutta",
    description:
      "From idea to shipped product: web or mobile app, backend, APIs, database and deployment, with the AI built in. Flutter, Swift, FastAPI, Docker.",
    kicker: "Service · Full product builds",
    h1: ["Full product ", "development"],
    lede:
      "From idea to shipped product. The whole product, not just the AI part: web or mobile app, backend and APIs, through to deployment, as code your team can own.",
    stack: ["Flutter", "Swift", "FastAPI", "Supabase", "Docker", "CI/CD"],
    blocks: [
      {
        h: "What you get",
        list: [
          "A web or mobile app your users can open",
          "Backend, APIs and database behind it",
          "Deployment, and code your team can own",
          "The AI features built in from the start, not bolted on",
        ],
      },
      {
        h: "A good fit when",
        list: [
          "You have the idea and need one person to take it from zero to launch",
          "You want an MVP real users can try, not a pitch-deck prototype",
          "Your team is busy and needs a complete product delivered alongside them",
        ],
      },
      {
        h: "How I build products",
        p: [
          "I ship in small working slices, so there is something to use early and the riskiest part is tested first. The AI gets the same discipline as the rest: tests, logs, and checks on what it produces.",
          "Eddy, my Android app in development, is built this way: Flutter, Supabase and Gemini, with an Ask agent whose tools cover memory, lists, trips, weather and location, and a test suite that replays whole conversations. Fire TV Debloat, an open-source launcher for the Fire TV Stick Lite, is shipped.",
        ],
      },
      { h: "Proof", list: [{ text: "Eddy and Fire TV Debloat on the homepage", href: "/#independent" }, work.report] },
    ],
    next: [svc.agents, svc.hire],
  },
];

export const CASES: Doc[] = [
  {
    path: "/work/report-generation-platform",
    kind: "case",
    title: "Multi-Agent Audit Report Generation: Case Study",
    description:
      "A multi-agent RAG platform for audit reports from SharePoint files, with chapter validation and production deployment at two audit firms.",
    kicker: "Case study · Greychain AI · 2026 · Lead engineer",
    h1: ["Report Builder", " for audit teams"],
    lede:
      "I was the lead engineer and core technical decision-maker for Greychain’s Report Builder. It drafts 3,000–4,000-page audit reports from source documents. It checks each chapter against its sources and gives reviewers control over the final report. Two large audit firms use it in production.",
    glance: [
      ["For", "Audit practices of large firms (two in production)"],
      ["My role", "Lead engineer and core technical decision-maker"],
      ["When", "Since January 2026"],
      ["Built with", "Python, FastAPI, multi-agent LLMs, RAG, SharePoint, Microsoft Graph"],
    ],
    facts: [
      ["Reports", "document-based drafting"],
      ["Weeks", "instead of multi-month cycles"],
      ["2", "large audit firms in production"],
    ],
    stack: ["Multi-agent", "RAG", "Microsoft Graph", "FastAPI", "SharePoint"],
    blocks: [
      {
        h: "The problem",
        p: ["Audit reports were assembled by hand from material in document libraries, with report cycles taking months."],
      },
      {
        h: "What I built",
        list: [
          "Single and batch ingestion of PDF, DOCX and Excel files and images from SharePoint through Microsoft Graph, with automatic document categorisation and classification",
          "A template mechanism that parses an uploaded reference report, extracts its table of contents and builds the matching chapter and section structure for every new report",
          "Per-section reference snippets and writing instructions for one LLM writer agent per section; the agents query the RAG system themselves, so the work needs almost no manual intervention",
          "Chapter-level validation across every chapter, version control, section-scoped chat assistants, and full editorial control: people can add, edit or remove chapters, by hand or with AI",
          "Production deployment with enterprise security controls, taken through penetration testing",
        ],
      },
      { h: "Design and checks", p: ["I led the technical decisions, including assigning a writer agent to each section with its own references and instructions. Every chapter has a validation step; the production deployment also went through penetration testing."] },
      {
        h: "Results",
        list: [
          "Automates document-based report drafting",
          "Multi-month report cycles cut to weeks",
          "Live with two large audit firms after penetration testing",
        ],
      },
      {
        h: "Also on this project",
        p: ["When a production database was lost during a manual DevOps change, and both internal recovery and AWS support came up empty, I rebuilt about 80% of it from system logs."],
      },
    ],
    next: [svc.agents, svc.rag],
  },
  {
    path: "/work/alfatrx-biopharma-analytics",
    kind: "case",
    title: "AlfaTRx: NL-SQL and RAG Analytics Chatbot — Case Study",
    description:
      "A chatbot that lets biopharma teams ask data questions in plain English, using NL-SQL, RAG and semantic search.",
    kicker: "Case study · Anervea.AI · 2025 · Led end to end",
    h1: ["AlfaTRx: ", "biopharma intelligence"],
    lede:
      "A multi-source analytics chatbot that lets biopharma medical and commercial teams ask their data questions in plain English, with answers streamed back and charts built in.",
    glance: [
      ["For", "Cross-functional medical and commercial teams in biopharma"],
      ["My role", "Led development end to end"],
      ["When", "July–December 2025"],
      ["Built with", "LLMs, NL-SQL, RAG, semantic search, LangChain, websockets, Highcharts"],
    ],
    facts: [
      ["Data + documents", "queried in plain English"],
      ["Plain English", "instead of waiting on an analyst"],
    ],
    stack: ["NL-SQL", "RAG", "Semantic search", "LangChain", "Websockets", "Highcharts"],
    blocks: [
      { h: "The problem", p: ["Biopharma teams needed answers from their data, such as which assets moved to phase 3 this quarter, and had to wait for an analyst to write the query."] },
      {
        h: "What I built",
        list: [
          "NL-SQL that turns a plain-English question into a database query",
          "RAG and semantic search for questions whose answers live in documents",
          "Live conversational flows over websockets, with AI-generated Highcharts for the numbers",
          "UX decisions grounded in user-psychology research",
        ],
      },
      { h: "Design and checks", p: ["I led development end to end, using NL-SQL for database questions and RAG with semantic search for document questions. The available project notes do not describe a repeatable evaluation."] },
      { h: "Illustrative workflow", p: ["Synthetic example: a team member asks which assets entered phase 3 this quarter. The system turns the question into a database query and can present the returned numbers as a chart; for questions answered by documents, it uses RAG and semantic search. I led development end to end, including these retrieval, query and conversational components."] },
    ],
    next: [{ text: "Discuss a paid document AI pilot", href: "/hire-freelance-ai-engineer#document-ai-pilot" }, svc.rag],
  },
  {
    path: "/work/care-easy-clinical-ai",
    kind: "case",
    title: "Care-Easy: Clinical NLP and LLM Backend — Case Study",
    description:
      "Backend for a doctor-facing app that turns prescriptions, diagnostics and clinical notes into patient summaries and diet plans. 60–70% less manual reporting.",
    kicker: "Case study · Anervea.AI · 2025 · Backend",
    h1: ["Care-Easy: ", "a doctor’s AI companion"],
    lede:
      "Backend for a doctor-facing platform that watches patients in real time and writes its own reports: personalised diet plans, plain-language summaries and progress dashboards.",
    glance: [
      ["For", "Doctors and their patients"],
      ["My role", "Backend engineer"],
      ["When", "July–December 2025"],
      ["Built with", "Python, generative AI, spaCy, NLTK, real-time APIs"],
    ],
    facts: [
      ["60–70%", "less manual reporting"],
      ["≈3×", "better patient comprehension (doctors’ estimate)"],
      ["100s", "of patient interactions a day"],
    ],
    stack: ["Generative AI", "spaCy / NLTK", "Real-time APIs", "Python"],
    blocks: [
      { h: "The problem", p: ["Doctors spent time writing reports and explaining clinical documents that patients struggled to follow."] },
      {
        h: "What I built",
        list: [
          "NLP and LLM pipelines that turn prescriptions, diagnostics and clinical notes into explainable summaries",
          "Personalised diet plans and progress dashboards",
          "Real-time APIs for patient monitoring, built for high availability and secure handling of patient data",
        ],
      },
      { h: "Results", list: ["60–70% less manual reporting", "≈3× better patient comprehension, based on doctor feedback", "Runs in production, handling hundreds of patient interactions a day across multi-report workflows"] },
    ],
    next: [svc.integ, svc.hire],
  },
  {
    path: "/work/aiaccountant-transaction-categorisation",
    kind: "case",
    title: "AI Accountant: from bank statements to bookkeeping",
    description:
      "As a founding engineer at AI Accountant, I built the systems that identify merchants and categorise transactions for finance teams.",
    kicker: "Case study · AI Accountant · Founding engineer · 2024–2025",
    h1: ["AI Accountant: ", "from bank statements to bookkeeping"],
    lede:
      "A bank statement tells you that money moved. An accountant still has to work out who was paid, what the payment was for and which bill it belongs to. As a founding engineer at AI Accountant, I built the part that identifies merchants and categorises transactions.",
    glance: [
      ["For", "Accountants and finance teams at Indian startups and small businesses"],
      ["My role", "Founding engineer · Transaction categorisation, data pipelines and AWS deployment"],
      ["When", "February 2024–June 2025"],
      ["Built with", "Python, SQL, NLP, LLMs, retrieval-augmented generation (RAG), AWS"],
    ],
    stack: ["Python", "SQL", "RAG", "AWS", "CI/CD"],
    blocks: [
      { h: "How KoreFi became AI Accountant", p: ["At Interropac Private Limited, I worked across Karbon Card and its sister company, AI Accountant. The product grew out of a question from Karbon Card customers. Could they get the same visibility into bank transactions that they already had for card spending?", "The team expanded Spendlytics into KoreFi, then AI Accountant. The goal was to take repetitive bookkeeping off accountants’ desks while letting them keep the accounting software they already used."] },
      { h: "What a transaction can tell you", p: ["Consider a fictional bank entry, “AMZN MKTP IN*2K4”. You might recognise Amazon, but that same merchant could have sold the company office supplies or a laptop. Identifying the merchant and deciding how to book the expense are two separate problems. The invoice can provide the detail a bank statement leaves out."] },
      { h: "What I built", list: [
        "I used NLP, retrieval and language models to identify merchants across inconsistent bank descriptions and assign transaction categories as records arrived.",
        "I built Python and SQL pipelines to bring Amazon and Walmart records into a common format. The new pipelines processed marketplace data 50% faster.",
        "I deployed the transaction processing service on AWS and set up automated tests, CI/CD and monitoring.",
      ] },
      { h: "Where it fits today", p: ["Finance teams now use AI Accountant to match transactions with invoices and bills, review ledger entries and sync approved records to Tally. The company reports that more than 400 companies have switched to the product.", "For example, Sinnova Tech Engineering says its team processes 120 purchase bills a month in under an hour. That is a customer result for the current product. My work focused on transaction data and categorisation."],
        list: [
          { text: "How the product works", href: "https://www.aiaccountant.com/" },
          { text: "AI Accountant’s history and adoption", href: "https://www.aiaccountant.com/about-us" },
          { text: "Sinnova Tech Engineering’s experience", href: "https://www.aiaccountant.com/sinnova-tech-engineering-tally-purchase-bill-automation" },
        ] },
    ],
    next: [svc.integ, svc.hire],
  },
];

export const ARTICLE: Doc = {
  path: "/writing/windows-games-on-apple-silicon",
  kind: "article",
  published: "2026-11-21",
  title: "Windows Games on Apple Silicon: Heroic, Wine, DXVK, DXMT",
  description:
    "A tested playbook for DirectX 11 games on a fanless MacBook Air M4 with Heroic and Wine: which runner pairs with DXVK, DXMT or D3DMetal, and how each fails.",
  kicker: "Write-up · Tested June–November 2026",
  h1: ["Windows games on ", "Apple Silicon"],
  lede:
    "How I ran DirectX 11 Windows games on a fanless MacBook Air M4 (10-core GPU, 16 GB, 1080p) with Heroic and Wine: which Wine build pairs with which graphics layer, how each mismatch fails, and how to keep a fanless Mac cool.",
  blocks: [
    {
      h: "The stack",
      table: [
        ["Piece", "What it does"],
        ["Heroic Games Launcher", "Front end: launches the .exe with per-game Wine settings"],
        ["Wine runners (Heroic’s Wine Manager, or Gcenx’s macOS Wine builds)", "Run the Windows executable"],
        ["DXVK, DXMT, Game Porting Toolkit (D3DMetal)", "Translate Direct3D to Metal"],
        ["Wine prefixes", "One fake Windows install per game or runner"],
        ["MacStereoFix", "Fixes quiet dialogue in 5.1 games"],
      ],
    },
    {
      h: "Choosing a runner and renderer: the rules",
      steps: [
        "Default to Wine-CrossOver 23.7.1 with DXVK. DXVK goes D3D11 → Vulkan → MoltenVK → Metal.",
        "DXVK needs a runner that ships MoltenVK. Never pair DXVK with GPTK: GPTK has no Vulkan, so the game fails with “Adapter is not a DXVK adapter”. With GPTK, turn DXVK off and use its built-in D3DMetal.",
        "Flicker on foliage or shadows that no in-game setting fixes comes from the double translation itself. Switch to DXMT, which goes D3D11 → Metal directly.",
        "A game that queries the AMD display library and aborts (unimplemented function atiadlxx.dll): set WINEDLLOVERRIDES=atiadlxx=;atiadlxy= to disable those DLLs. Common in Ubisoft games.",
        "A mainline Wine build (devel or staging) needs its own fresh prefix; a CrossOver-made prefix aborts on ntdll.__wine_unix_call. Copy DXVK’s d3d11.dll, dxgi.dll and d3d10core.dll into its system32.",
        "Old mainline builds (11.0 and earlier) crash with “mmap() Cannot allocate memory” under Rosetta. 11.10 fixed this.",
        "WhiskyWine 7.7 and Wine-Devel 11.10 need esync only (msync off). CrossOver 23.7.1 is fine with both.",
        "ROSETTA_ADVERTISE_AVX=1 helps some x86 games run; it is a compatibility switch, not a speed boost.",
        "On a fanless Mac, cap the frame rate below what the machine can sustain (with DXVK, DXVK_FRAME_RATE between 30 and 48). Uncapped, frame rates swing as the chip throttles after 15–20 minutes.",
        "Shader injectors (ReShade, SweetFX, 3Dmigoto) fail on Wine with dxvk-macOS 1.10.3. Config edits, texture packs, dxvk.conf and settings-patching ASI mods do work.",
        "Games whose builds include EasyAntiCheat do not run on macOS Wine: EAC’s Wine support exists only for Linux and Proton.",
      ],
    },
    {
      h: "Recipe: building a DXMT runner for Heroic",
      p: [
        "Heroic 2.22 downloads DXMT but never pairs it with a Wine build. Copy a Wine-Staging runner, overwrite d3d10core, d3d11, dxgi and winemetal DLLs (x86_64 and i386) and winemetal.so with DXMT’s, and append -DXMT to the version strings in the copy’s Info.plist. Point the game at that runner with DXVK auto-install off.",
        "Then delete DXVK’s d3d11.dll, dxgi.dll and d3d10core.dll from the prefix’s system32 and syswow64. Otherwise the native,builtin override order loads DXVK and DXMT never runs.",
      ],
      code: `W=~/Library/Application\\ Support/heroic/tools/wine
cp -R "$W/Wine-Staging-macOS-latest" "$W/Wine-Staging-macOS-latest-DXMT"
# overwrite in the copy's Contents/Resources/wine/lib/wine/ with dxmt-v0.80-builtin:
#   {x86_64,i386}-windows/{d3d10core,d3d11,dxgi,winemetal}.dll and x86_64-unix/winemetal.so`,
    },
    {
      h: "Recipe: testing a runner without Heroic",
      p: ["This reproduces Heroic’s launch environment, which is the fastest way to test a new runner or prefix. A growing <Game>.dxvk-cache file next to the exe means the game is actually rendering."],
      code: `WINEPREFIX=~/Games/Heroic/Prefixes/<prefix> WINEESYNC=1 WINEMSYNC=0 \\
WINEDLLOVERRIDES="atiadlxx=;atiadlxy=;d3d11=n,b;dxgi=n,b" \\
  "<runner>/bin/wine" "<game>/bin/Game.exe"`,
    },
    {
      h: "What ran, and how",
      table: [
        ["Game", "Runner and renderer", "Result"],
        ["Assassin’s Creed IV Black Flag", "CrossOver 23.7.1 + DXVK, later DXMT at a flat 30 fps", "Played, modded"],
        ["Mafia: Definitive Edition", "CrossOver 23.7.1 + DXVK, launched outside Heroic", "Played"],
        ["Far Cry 4", "Wine-Staging + DXMT (fixed the flicker)", "Played"],
        ["The Witcher 3 (next-gen, DX12)", "GPTK 3.0 (D3DMetal) + a FidelityFX proxy DLL", "Locked 30 fps on High with SSR off"],
      ],
    },
    {
      h: "Per-game fixes worth knowing",
      list: [
        "Heroic’s virtual desktop can hang some games at swapchain creation (0% CPU). Mafia only starts when launched directly with a script.",
        "Far Cry 4: TXAA → SMAA fixed only the foliage flicker; DXMT fixed shadows and trees. MouseWarpOverride=force keeps the camera from stopping at the screen edge.",
        "Far Cry 4 on an external monitor whose EDID says “TV”: set SafeFrameAreaWidth and SafeFrameAreaHeight to 1 in GamerProfile.xml to remove the overscan crop.",
        "AC IV rewrites its graphics config on exit; lock it with chmod 444 after editing.",
        "The Witcher 3 DX12: GPTK 4.0 beta 3 fails with “dxgi.dll failed to initialize” on current Wine hosts; GPTK 3.0 works. HairWorks crashes D3DMetal, so keep it off.",
      ],
    },
    {
      h: "Keeping a fanless Mac smooth and cool",
      list: [
        "Sustained power on an M4 Air is roughly 8–9 W, so the levers are a more efficient renderer, a frame cap the chip holds when hot, and render resolution.",
        "Cap through DXMT with DXMT_CONFIG=\"d3d11.preferredMaxFrameRate=30;\". The cap must divide the refresh rate, so 30 or 60 on a 60 Hz panel; Metal paces the frames evenly.",
        "For heavier scenes, DXMT_METALFX_SPATIAL_SWAPCHAIN=1 with the game at half resolution lets MetalFX upscale it.",
        "Newer Gcenx Wine builds (11.10, 11.21) no longer export macdrv_functions, which DXMT needs. Check a build with nm -g …/winemac.so | grep macdrv_functions before pairing.",
        "Keep macOS High Resolution (Retina) mode off in Wine: it renders four times the pixels.",
        "The Witcher 3 measured on full High outdoors: 35–36 ms per frame, 27–28 fps with the GPU at 98%. High with screen-space reflections off: 25–28 ms, a locked 30 fps.",
      ],
    },
  ],
  next: [svc.hire, { text: "More of my independent work", href: "/#independent" }],
};

export const DOCS: Doc[] = [HIRE, ...SERVICES, ...CASES, ARTICLE];
