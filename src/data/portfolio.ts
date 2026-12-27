// ─────────────────────────────────────────────────────────────────────────────
// All portfolio content lives here. Every claim below was checked against the
// project READMEs on github.com/SamarthML and the resume in /public.
// Edit this file to update the site — no component changes needed.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Samarth ML",
  shortName: "Samarth",
  title: "AI Engineer",
  tagline: "AI Engineer building intelligent systems with Generative AI.",
  intro:
    "I engineer intelligent applications using LLMs, RAG architectures, and agentic workflows — turning complex information into reliable AI-powered experiences.",
  positioning:
    "I build intelligent AI systems that transform complex data into reliable, actionable insights. My focus is on Retrieval-Augmented Generation, LLM-powered applications, agentic workflows, and production-ready AI solutions.",
  specialties: [
    "Retrieval-Augmented Generation",
    "Large Language Models",
    "Agentic AI",
    "AI Application Development",
    "Machine Learning",
  ],
  location: "Pune, India",
  company: "Tech Mahindra",
  email: "samarthml015@gmail.com",
  github: "https://github.com/SamarthML",
  linkedin: "https://www.linkedin.com/in/samarth-ml-71ba02250",
  resume: "/Samarth_ML_AI_Engineer_Resume.pdf",
  siteUrl: "https://samarthml.vercel.app",
};

export const heroStats = [
  { value: "2 yrs", label: "AI Engineer at Tech Mahindra" },
  { value: "6", label: "AWS & Google Cloud certifications" },
  { value: "16,917", label: "chunks indexed in Insight Analyst" },
  { value: "393", label: "backend tests in AgencyPilot AI" },
];

export type ProjectStatus = "Live" | "Complete" | "Active development";

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  statusNote?: string;
  oneLiner: string;
  problem: string;
  solution: string;
  pipeline?: string[];
  /** Text under the pipeline on the Architecture tab; defaults to `solution`. */
  architectureNote?: string;
  stack: string[];
  decisions: { title: string; body: string }[];
  results?: { label: string; value: string; note?: string }[];
  resultsNote?: string;
  github?: string;
  demo?: string;
  extraLinks?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "insight-analyst",
    title: "Insight Analyst",
    subtitle: "Advanced financial RAG system",
    status: "Active development",
    statusNote: "Core pipeline, evaluation, routing and UI complete · tabular analysis & API pending",
    oneLiner:
      "A research assistant over SEC 10-K filings and Fed, BIS and World Bank reports — hybrid retrieval, cross-encoder reranking, query-type routing and a two-track evaluation harness.",
    problem:
      "Financial filings are near-duplicates of each other: three Microsoft 10-Ks differ mostly in their figures and years. Dense and keyword retrievers both find the right company and the wrong edition — evaluation traced 10 of 22 retrieval misses to exactly this.",
    solution:
      "Dense + BM25 retrieval fused with Reciprocal Rank Fusion, a cross-encoder reranker, and a query router that sends exact-fact questions through temporal metadata filtering and conceptual questions through reranking. Every answer cites its source chunks.",
    pipeline: [
      "33 documents",
      "Token-aware chunking",
      "bge-small embeddings",
      "Dense + BM25",
      "RRF fusion",
      "Query router",
      "Filter / Rerank",
      "LLM (Groq)",
      "Cited answer",
    ],
    stack: [
      "Python",
      "LangChain",
      "ChromaDB",
      "BM25",
      "RRF",
      "Cross-Encoder",
      "Sentence Transformers",
      "RAGAS",
      "Groq",
      "Streamlit",
    ],
    decisions: [
      {
        title: "Filtering and reranking fix different failures",
        body: "Temporal filtering lifted exact-fact hit rate 0.538 → 0.692; reranking lifted conceptual hit rate 0.333 → 0.444. Stacking both hurt exact-fact questions, so the system routes by query type instead.",
      },
      {
        title: "Caught a silent 60% truncation bug",
        body: "The chunker counted tokens with tiktoken, but bge-small uses WordPiece and truncates at 512. Re-sizing chunks in the embedding model's own tokenizer (250 tokens, 40 overlap) fixed it — 5,227 → 16,917 chunks.",
      },
      {
        title: "Noise floor before conclusions",
        body: "Re-ran an unchanged config on a second day to measure judge drift (0.031 faithfulness, 0.021 relevancy). No LLM-judged gap smaller than that is reported as a real difference.",
      },
      {
        title: "Two-track evaluation",
        body: "22 labelled answerable questions scored by exact set comparison against ground-truth chunks, plus 6 adversarial questions checking the system declines or asks for clarification.",
      },
    ],
    results: [
      { label: "Hit rate", value: "0.591", note: "vs 0.455 hybrid baseline" },
      { label: "MRR", value: "0.392", note: "vs 0.311 hybrid baseline" },
      { label: "Faithfulness", value: "0.942", note: "RAGAS, routed config" },
      { label: "Retrieval latency", value: "~1.2s", note: "end to end, CPU-only" },
    ],
    resultsNote:
      "28 evaluation questions (22 answerable + 6 adversarial). Retrieval metrics are deterministic; judged metrics carry a measured noise floor.",
    github: "https://github.com/SamarthML/insight-analyst",
  },
  {
    id: "agencypilot-ai",
    title: "AgencyPilot AI",
    subtitle: "Full-stack AI workspace for digital agencies",
    status: "Live",
    oneLiner:
      "Four AI micro apps — KPI insights, SEO audit, a RAG client copilot and a monthly report generator — sharing one provider-agnostic LLM layer that logs tokens, latency and cost on every call.",
    problem:
      "Agencies spend hours each month turning client data into the same deliverables. LLMs suit that work only if they're grounded in real numbers and documents, and their cost is visible.",
    solution:
      "A FastAPI backend with a single LLM abstraction over Groq, OpenAI and Claude; Pandas computes every KPI so the model only explains numbers. A pgvector RAG copilot streams cited answers over SSE. Deployed on Vercel, Render and Neon.",
    pipeline: [
      "Next.js UI",
      "FastAPI",
      "Pandas KPIs / SEO checks / RAG",
      "LLM layer (Groq · OpenAI · Claude)",
      "Usage & cost log",
      "Postgres + pgvector",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Pandas",
      "fastembed (ONNX)",
      "Groq · OpenAI · Claude",
      "Docker",
      "GitHub Actions",
    ],
    decisions: [
      {
        title: "Numbers come from Pandas, never the LLM",
        body: "The model receives only computed KPI JSON and is forbidden from inventing figures. A test asserts no raw CSV rows reach the prompt.",
      },
      {
        title: "Chunk size chosen by measurement",
        body: "250-token chunks put the right page on top for 8/10 test questions versus 4/10 for whole-page chunks.",
      },
      {
        title: "Guardrail that skips the LLM",
        body: "Similarity threshold calibrated on real scores (in-document ≥ 0.52, unrelated 0.36–0.50). Below 0.5 the copilot declines without an LLM call — logged at $0.",
      },
      {
        title: "RAG in a 512 MB container",
        body: "Switched production embeddings to fastembed/ONNX, disabled the ONNX memory arena and cut batch size to 8: ~320 MB idle, ~400 MB peak.",
      },
      {
        title: "SSRF-guarded SEO fetcher",
        body: "Every resolved IP must be public, re-checked on each redirect, with the connection pinned to the validated IP to block DNS rebinding.",
      },
    ],
    results: [
      { label: "Backend tests", value: "393", note: "pytest, CI-enforced" },
      { label: "Coverage", value: "92.9%", note: "≥ 85% gate in CI" },
      { label: "Copilot top-page hit", value: "8/10", note: "vs 4/10 page-level chunks" },
      { label: "Peak memory", value: "~400 MB", note: "on a 512 MB free tier" },
    ],
    github: "https://github.com/SamarthML/agencypilot-ai",
    demo: "https://agencypilot-ai-three.vercel.app",
    extraLinks: [{ label: "API docs", href: "https://agencypilot-ai-k883.onrender.com/docs" }],
  },
  {
    id: "docs-assistant",
    title: "Docs Assistant",
    subtitle: "Document Q&A with agentic ticketing",
    status: "Complete",
    oneLiner:
      "A FastAPI service that answers questions from uploaded documents with file-and-page citations, refuses when the answer isn't there, and lets the LLM raise support tickets through function calling.",
    problem:
      "Document Q&A that guesses is worse than none. The service had to answer only from uploaded files, cite them precisely, and safely turn requests into tickets — plus accept signed webhooks without duplicates.",
    solution:
      "Per-page chunking, local bge-small embeddings in pgvector (HNSW, cosine), and a two-layer anti-hallucination guard. A create_ticket tool is offered to the LLM, with arguments validated by Pydantic before anything is saved.",
    pipeline: [
      "PDF / TXT / MD upload",
      "Per-page chunking",
      "fastembed bge-small",
      "pgvector (HNSW)",
      "Similarity guard",
      "Groq LLM + create_ticket tool",
      "Cited answer / ticket",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "fastembed", "Groq", "Pydantic", "Docker", "GitHub Actions"],
    decisions: [
      {
        title: "Two layers against guessing",
        body: "A 0.5 similarity threshold (answerable questions scored 0.67–0.83, off-topic 0.38) skips the LLM entirely; a strict NOT_FOUND prompt rule catches on-topic pages that still lack the answer.",
      },
      {
        title: "Citations that point to the right page",
        body: "Each page is chunked separately (800 chars, 100 overlap), so every chunk belongs to exactly one page and sources come from the chunk numbers the model actually cites.",
      },
      {
        title: "Idempotent, signed webhooks",
        body: "HMAC-SHA256 over the raw body with constant-time comparison; event_id as primary key with INSERT … ON CONFLICT, so redeliveries are detected by the database rather than a racy check.",
      },
      {
        title: "Validated tool calls",
        body: "The LLM decides when to call create_ticket; Pydantic validates title, priority and description before saving, and invalid arguments save nothing.",
      },
    ],
    results: [
      { label: "Hit@1", value: "0.80", note: "labelled retrieval eval" },
      { label: "Hit@4", value: "1.00", note: "every expected page in top 4" },
      { label: "MRR", value: "0.90" },
      { label: "Tests", value: "13", note: "pytest + GitHub Actions" },
    ],
    resultsNote: "Retrieval evaluated on 10 labelled questions (top_k = 4).",
    github: "https://github.com/SamarthML/docs-assistant",
  },
  {
    id: "agentic-ecommerce-support",
    title: "Agentic E-commerce Support",
    subtitle: "LangGraph customer-support agent",
    status: "Complete",
    statusNote: "Runs locally with synthetic data. Built with Claude Code.",
    oneLiner:
      "A customer-support agent that answers order and policy questions and prepares refund requests. The LLM understands the message, Python applies the rules, and a person approves every refund.",
    problem:
      "Letting an LLM decide everything is risky. It can invent policies, be talked into a refund, or reveal another customer's order.",
    solution:
      "A LangGraph workflow that classifies each message and follows one of six paths. Orders and refund rules run in plain Python, policy answers must cite a checked source, and refunds pause until a person decides.",
    pipeline: ["Chat page", "FastAPI (signed session)", "LangGraph", "One of six paths"],
    architectureNote:
      "Groq classifies messages and words policy answers. ChromaDB searches 22 policy sections. SQLite stores orders, refunds and saved chats. Langfuse records each step without message text.",
    stack: ["Python", "LangGraph", "Groq", "ChromaDB", "FastAPI", "SQLite", "Langfuse", "Docker"],
    decisions: [
      {
        title: "Code decides refund eligibility",
        body: "The rules run in code, not the LLM, so the result is consistent and testable.",
      },
      {
        title: "Customer identity comes from the session",
        body: "It is never taken from the message or the LLM.",
      },
      {
        title: "Refunds pause for a person",
        body: "They pause with a LangGraph interrupt and continue after a person decides, even after a restart.",
      },
      {
        title: "Policy answers are checked in code",
        body: "Sources must be real and numbers must appear in them. Otherwise a person takes over.",
      },
    ],
    results: [
      { label: "Cases passed", value: "44/48", note: "one end-to-end run with the real model" },
      { label: "Critical failures", value: "0", note: "no customer data leaked, no refund approved without a person" },
      { label: "Policy questions", value: "5/8", note: "weakest area" },
    ],
    resultsNote: "Small synthetic set written for this project, not real customer traffic.",
    github: "https://github.com/SamarthML/agentic-ecommerce-support",
  },
];

export const experience = {
  role: "AI Engineer",
  company: "Tech Mahindra",
  period: "Dec 2024 – Present",
  location: "Pune, India",
  project: "Production RAG chatbot · telecom use case",
  problem:
    "The retrieval pipeline sometimes returned irrelevant chunks even when the knowledge base held the right information — lowering answer quality and raising hallucination risk.",
  contributions: [
    "Experimented with fixed-size and semantic chunking strategies",
    "Evaluated chunk sizes of 500, 800 and 1,000 characters with 50, 100 and 150-character overlap",
    "Worked on metadata filtering by document type, document ID, department, year/date and page number",
    "Evaluated retrieval with Precision@K, Recall@K and MRR on ~200 representative telecom questions against a baseline",
    "Used LangSmith traces to tell retrieval failures apart from generation failures",
    "Worked with AWS and Google Cloud services, including their AI services",
    "Supported Docker containerization and AWS CI/CD configuration for deployment",
  ],
  teamOutcomes: [
    { value: "~25%", label: "relative improvement in retrieval precision vs baseline" },
    { value: "~40%", label: "reduction in manual effort searching telecom documents" },
  ],
  teamNote:
    "Team-reported outcomes. I contributed to them as part of the team; they are not mine alone.",
  stack: ["LangChain", "LangGraph", "LangSmith", "OpenAI APIs", "Hugging Face", "Docker", "AWS", "Google Cloud", "CI/CD"],
  highlights: ["Production RAG", "Retrieval Optimization", "LLM Applications", "LangGraph", "Evaluation", "AWS", "Google Cloud"],
};

export const skills: { category: string; items: string[] }[] = [
  {
    category: "Generative AI",
    items: ["LLMs", "RAG", "Agentic AI", "Prompt Engineering", "Hallucination Mitigation", "Tool Calling", "Function Calling", "Structured Outputs"],
  },
  { category: "Frameworks", items: ["LangChain", "LangGraph", "LlamaIndex", "CrewAI"] },
  {
    category: "Retrieval Engineering",
    items: ["Hybrid Search", "BM25", "Dense Retrieval", "RRF", "Cross-Encoder Reranking", "Embeddings", "Vector Databases", "Query Routing", "Metadata Filtering"],
  },
  {
    category: "Evaluation & Observability",
    items: ["RAGAS", "Faithfulness", "Answer Relevancy", "Context Precision", "Context Recall", "Hit Rate", "MRR", "LangSmith"],
  },
  { category: "Programming", items: ["Python", "SQL", "TypeScript", "FastAPI", "REST APIs", "Pydantic"] },
  { category: "Databases", items: ["PostgreSQL", "pgvector", "ChromaDB", "FAISS"] },
  { category: "Cloud & DevOps", items: ["AWS", "Google Cloud", "Docker", "CI/CD", "GitHub Actions", "Vercel", "Git"] },
  { category: "Model Ecosystem", items: ["OpenAI", "Claude", "Groq", "Hugging Face", "Sentence Transformers"] },
];

export type Cert = {
  name: string;
  issuer: "AWS" | "Google Cloud";
  level: string;
  url: string;
  extra?: { label: string; href: string };
};

export const certifications: Cert[] = [
  {
    name: "Certified Generative AI Developer",
    issuer: "AWS",
    level: "Professional",
    url: "https://www.credly.com/badges/1241f019-6f71-45d5-a01e-1e974b556e0c/public_url",
    extra: { label: "Early Adopter badge", href: "https://www.credly.com/badges/937bb32a-b206-4040-876b-cd96728deead/public_url" },
  },
  {
    name: "Professional Machine Learning Engineer",
    issuer: "Google Cloud",
    level: "Professional",
    url: "https://www.credly.com/badges/96e77d1a-e323-471a-9d70-52df7a54fc05/public_url",
  },
  {
    name: "Gemini Enterprise Agent Development",
    issuer: "Google Cloud",
    level: "Partner Specialist",
    url: "https://www.credly.com/badges/2176b530-08c2-407b-b74f-25f1b867a4b5/public_url",
  },
  {
    name: "Certified Machine Learning Engineer",
    issuer: "AWS",
    level: "Associate",
    url: "https://www.credly.com/badges/c68296e9-dc56-4b1c-af93-d9e29ffbb581/public_url",
  },
  {
    name: "Associate Data Practitioner",
    issuer: "Google Cloud",
    level: "Associate",
    url: "https://www.credly.com/badges/f2a91a71-e639-4c82-a732-aed64435e3e4/public_url",
  },
  {
    name: "Certified Cloud Practitioner",
    issuer: "AWS",
    level: "Foundational",
    url: "https://www.credly.com/badges/8184024f-603c-4217-8ca9-506b9f8bceaf/public_url",
  },
];

export const ragSteps = [
  { title: "Data ingestion", body: "Pull source documents — filings, PDFs, Markdown — with their provenance (source, date, type) captured as metadata from the start.", where: "Insight Analyst fetches 33 public documents via EDGAR's API." },
  { title: "Document parsing", body: "Extract clean text page by page so every chunk can cite a page. Messy HTML and PDFs are where silent quality loss begins.", where: "Docs Assistant chunks each page separately for exact page citations." },
  { title: "Intelligent chunking", body: "Size chunks in the embedding model's tokenizer, not the chunker's, and choose size and overlap by measurement.", where: "250-token chunks: 8/10 top-page hits vs 4/10 in AgencyPilot." },
  { title: "Embedding generation", body: "Pick the model for the hardware and memory budget, and verify its max sequence length against real chunks.", where: "bge-small via fastembed/ONNX inside a 512 MB container." },
  { title: "Vector database", body: "Store vectors next to the data they describe; an HNSW cosine index keeps lookups fast.", where: "pgvector (HNSW) and ChromaDB." },
  { title: "Hybrid retrieval", body: "Dense search catches paraphrase, BM25 catches exact terms; Reciprocal Rank Fusion merges both rankings.", where: "Dense + BM25 → RRF in Insight Analyst." },
  { title: "Reranking", body: "A cross-encoder re-scores the top candidates — applied where it helps (conceptual queries), skipped where it hurts.", where: "Query router: filter for exact-fact, rerank for conceptual." },
  { title: "LLM generation", body: "Answer strictly from retrieved context, with a refusal path when the context doesn't contain the answer.", where: "Strict NOT_FOUND rule + similarity threshold guard." },
  { title: "Citation & grounding", body: "Every claim traces back to a file, page or chunk the model actually cited, so answers can be checked.", where: "File-and-page citations in Docs Assistant and AgencyPilot." },
  { title: "Evaluation & monitoring", body: "Labelled retrieval metrics (Hit rate, MRR), LLM-judged RAGAS metrics with a measured noise floor, and traces for debugging.", where: "Two-track harness; LangSmith traces at work." },
];

export const agentSteps = [
  { title: "User request", body: "Natural-language input arrives with conversation state." },
  { title: "Intent classification", body: "Decide what kind of task this is before choosing a path." },
  { title: "Agent router", body: "Conditional edges send the request to the right node or tool." },
  { title: "Tools", body: "Function calls to search, databases or APIs — arguments schema-validated." },
  { title: "Execution", body: "Run the step, update state, loop if more steps are needed." },
  { title: "Validation", body: "Check outputs against schemas and grounding before acting." },
  { title: "Human approval", body: "Risky or irreversible actions pause for a person to approve." },
  { title: "Final response", body: "Return a grounded answer with what was done and why." },
];

export const about = {
  paragraphs: [
    "I'm an AI Engineer at Tech Mahindra in Pune, where I work on retrieval for a production RAG chatbot — chunking experiments, metadata filtering and evaluation with Precision@K, Recall@K and MRR.",
    "Outside work I build end-to-end systems to go deeper than a single team role allows: a financial RAG engine with hybrid retrieval and query routing, a deployed multi-provider AI workspace, and a document assistant with agentic tool calling.",
    "My bias is toward measurement. I'd rather report 0.591 with a noise floor than a round number I can't defend — and I write down what didn't work as carefully as what did.",
  ],
  education: "B.E. in Electronics & Communication · SDM College of Engineering and Technology, Dharwad · 2024",
};
