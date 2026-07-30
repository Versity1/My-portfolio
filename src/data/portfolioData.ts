import { 
  TechSkill, 
  EnterpriseProject, 
  ExperienceItem, 
  MetricItem, 
  BlogArticle, 
  CertificationItem, 
  AwardItem, 
  TestimonialItem, 
  PinnedRepo 
} from '../types';

export const PERSONAL_INFO = {
  name: "Alex Rivers",
  title: "Senior Full Stack & Cloud Architect",
  headline: "Building Scalable Digital Products That Solve Real Business Problems.",
  shortBio: "Full Stack Software Engineer & Distributed Systems Architect specializing in high-throughput backends (Python, Django, FastAPI) and reactive web systems (React, TypeScript, Next.js). Proven track record of scaling cloud infrastructure across AWS & GCP.",
  location: "San Francisco, CA • Remote Worldwide",
  availabilityStatus: "Available for Q3 Senior/Staff roles & Consulting",
  yearsExperience: 8,
  email: "alex.rivers.dev@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  resumePdfUrl: "#resume-modal",
  heroBadges: [
    { name: "Python", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { name: "Django", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    { name: "FastAPI", color: "bg-teal-50 text-teal-700 border-teal-200" },
    { name: "React", color: "bg-sky-50 text-sky-700 border-sky-200" },
    { name: "TypeScript", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    { name: "PostgreSQL", color: "bg-blue-50 text-blue-800 border-blue-200" },
    { name: "Docker", color: "bg-sky-50 text-sky-800 border-sky-200" },
    { name: "Kubernetes", color: "bg-indigo-50 text-indigo-800 border-indigo-200" },
    { name: "Redis", color: "bg-rose-50 text-rose-700 border-rose-200" },
    { name: "Google Cloud", color: "bg-amber-50 text-amber-800 border-amber-200" },
  ]
};

export const TRUST_METRICS: MetricItem[] = [
  {
    id: "exp",
    value: 8,
    suffix: "+",
    label: "Years Experience",
    sublabel: "Distributed systems & full-stack",
    iconName: "Terminal",
    color: "text-indigo-600 bg-indigo-50"
  },
  {
    id: "projects",
    value: 45,
    suffix: "+",
    label: "Projects Delivered",
    sublabel: "Enterprise SaaS & cloud infrastructure",
    iconName: "Rocket",
    color: "text-emerald-600 bg-emerald-50"
  },
  {
    id: "clients",
    value: 28,
    suffix: "+",
    label: "Clients Served",
    sublabel: "Fortune 500s & Series B+ startups",
    iconName: "Users",
    color: "text-sky-600 bg-sky-50"
  },
  {
    id: "tech",
    value: 20,
    suffix: "+",
    label: "Technologies Mastered",
    sublabel: "Python, TS, Go, K8s, Cloud",
    iconName: "Brain",
    color: "text-violet-600 bg-violet-50"
  },
  {
    id: "github",
    value: 3420,
    suffix: "+",
    label: "GitHub Contributions",
    sublabel: "Active open-source committer in 2025-2026",
    iconName: "GitBranch",
    color: "text-amber-600 bg-amber-50"
  },
  {
    id: "opensource",
    value: 14,
    suffix: "",
    label: "Open Source Packages",
    sublabel: "PyPI & npm libraries with 120k+ downloads",
    iconName: "Globe",
    color: "text-emerald-600 bg-emerald-50"
  },
  {
    id: "mentored",
    value: 120,
    suffix: "+",
    label: "Engineers Mentored",
    sublabel: "Career growth & system design coaching",
    iconName: "Heart",
    color: "text-rose-600 bg-rose-50"
  }
];

export const ABOUT_STORY = {
  journey: [
    {
      year: "2018",
      title: "Foundations in Low-Level & Web Protocols",
      description: "Began journey optimizing Linux socket layers and writing async Python backend services. Built custom TCP socket parsers for real-time telemetry."
    },
    {
      year: "2020",
      title: "Scaling Distributed Backends at Scale",
      description: "Spearheaded Django to FastAPI migration at Datadog, reducing API latency by 68% for high-volume log parsing pipelines processing 2M events/sec."
    },
    {
      year: "2022",
      title: "Enterprise Architecture & Multi-Cloud Leadership",
      description: "Joined Stripe to lead core ledger microservices. Designed zero-downtime multi-region PostgreSQL failovers handling $1.2B in annualized transaction volume."
    },
    {
      year: "Present",
      title: "Staff Cloud Architect & AI Integration Pioneer",
      description: "Advising enterprise engineering teams on cloud-native migrations, AI RAG infrastructure with Gemini/Vector DBs, and modern TypeScript frontend architecture."
    }
  ],
  philosophy: [
    {
      title: "Simplicity Over Cleverness",
      description: "Code is read 10x more than it is written. Boring architecture with explicit boundaries beats complex abstractions every single time.",
      icon: "Shield"
    },
    {
      title: "Observability-First Design",
      description: "If you cannot measure p99 latencies, memory pressure, and queue lag under load, your system is not production ready.",
      icon: "Lightning"
    },
    {
      title: "Incremental Migration",
      description: "Avoid big-bang rewrites. Leverage Strangler Fig patterns and feature flags to evolve legacy systems with zero end-user disruption.",
      icon: "Globe"
    },
    {
      title: "Empathetic Technical Leadership",
      description: "Great software is built by healthy teams. Code reviews are opportunities for mentorship, clarity, and shared ownership.",
      icon: "Users"
    }
  ]
};

export const TECH_SKILLS: TechSkill[] = [
  // Backend
  { id: 'py', name: 'Python', category: 'Backend', iconName: 'Code', description: 'Core language for high-performance APIs, async tasks, and data engineering.', experienceLevel: 'Expert', yearsUsing: 8, featured: true, color: 'text-blue-600 bg-blue-50 border-blue-200' },
  { id: 'dj', name: 'Django / Django Ninja', category: 'Backend', iconName: 'Database', description: 'Enterprise ORM, administrative dashboards, REST/Pydantic schemas.', experienceLevel: 'Expert', yearsUsing: 7, featured: true, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  { id: 'fa', name: 'FastAPI', category: 'Backend', iconName: 'Zap', description: 'Asynchronous OpenAPI microservices with sub-millisecond overhead.', experienceLevel: 'Expert', yearsUsing: 5, featured: true, color: 'text-teal-600 bg-teal-50 border-teal-200' },
  { id: 'node', name: 'Node.js / Express', category: 'Backend', iconName: 'Terminal', description: 'Server-side TypeScript services, event loops, stream processing.', experienceLevel: 'Advanced', yearsUsing: 6, featured: false, color: 'text-green-600 bg-green-50 border-green-200' },
  { id: 'go', name: 'Go (Golang)', category: 'Backend', iconName: 'Cpu', description: 'Concurrent microservices, gRPC protocols, CLI utilities.', experienceLevel: 'Proficient', yearsUsing: 3, featured: false, color: 'text-cyan-600 bg-cyan-50 border-cyan-200' },

  // Frontend
  { id: 'react', name: 'React 19', category: 'Frontend', iconName: 'Layout', description: 'Server Components, Concurrent Mode, custom hooks, atomic state management.', experienceLevel: 'Expert', yearsUsing: 7, featured: true, color: 'text-sky-600 bg-sky-50 border-sky-200' },
  { id: 'ts', name: 'TypeScript', category: 'Frontend', iconName: 'FileCode', description: 'Strict typing, generic inference, AST analysis, enterprise type safety.', experienceLevel: 'Expert', yearsUsing: 6, featured: true, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
  { id: 'next', name: 'Next.js App Router', category: 'Frontend', iconName: 'Globe', description: 'SSR/SSG streaming, Edge runtime, server actions, route handlers.', experienceLevel: 'Advanced', yearsUsing: 4, featured: true, color: 'text-neutral-800 bg-neutral-100 border-neutral-300' },
  { id: 'tw', name: 'Tailwind CSS', category: 'Frontend', iconName: 'Palette', description: 'Design systems, responsive fluid layouts, custom themes.', experienceLevel: 'Expert', yearsUsing: 5, featured: false, color: 'text-teal-600 bg-teal-50 border-teal-200' },

  // Databases
  { id: 'pg', name: 'PostgreSQL / PostGIS', category: 'Databases', iconName: 'Database', description: 'Relational data modeling, CTEs, indexing (BRIN, GIN), spatial queries.', experienceLevel: 'Expert', yearsUsing: 8, featured: true, color: 'text-blue-700 bg-blue-50 border-blue-200' },
  { id: 'redis', name: 'Redis', category: 'Databases', iconName: 'Zap', description: 'Pub/Sub queues, distributed locking, in-memory caching, rate limiting.', experienceLevel: 'Expert', yearsUsing: 6, featured: true, color: 'text-red-600 bg-red-50 border-red-200' },
  { id: 'qdrant', name: 'Qdrant / Vector DBs', category: 'Databases', iconName: 'Brain', description: 'Embeddings storage, HNSW indexing, semantic vector search.', experienceLevel: 'Advanced', yearsUsing: 2, featured: false, color: 'text-amber-600 bg-amber-50 border-amber-200' },

  // Cloud & DevOps
  { id: 'docker', name: 'Docker / Compose', category: 'DevOps', iconName: 'Box', description: 'Multi-stage lightweight builds, container security, network isolation.', experienceLevel: 'Expert', yearsUsing: 7, featured: true, color: 'text-blue-600 bg-blue-50 border-blue-200' },
  { id: 'k8s', name: 'Kubernetes (EKS/GKE)', category: 'DevOps', iconName: 'Server', description: 'Helm charts, ingress controllers, HPA scaling, service meshes.', experienceLevel: 'Advanced', yearsUsing: 4, featured: true, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  { id: 'gcp', name: 'Google Cloud Platform', category: 'Cloud', iconName: 'Cloud', description: 'Cloud Run, Pub/Sub, Cloud SQL, BigQuery, IAM policies.', experienceLevel: 'Expert', yearsUsing: 6, featured: true, color: 'text-amber-700 bg-amber-50 border-amber-200' },
  { id: 'aws', name: 'AWS Infrastructure', category: 'Cloud', iconName: 'CloudRain', description: 'ECS, S3, CloudFront, Lambda, RDS Aurora, ElastiCache.', experienceLevel: 'Advanced', yearsUsing: 6, featured: false, color: 'text-orange-600 bg-orange-50 border-orange-200' },

  // AI & Architecture
  { id: 'ai', name: 'Gemini AI API & RAG', category: 'AI', iconName: 'Sparkles', description: 'Structured JSON outputs, function calling, multi-modal context windows.', experienceLevel: 'Expert', yearsUsing: 2, featured: true, color: 'text-violet-600 bg-violet-50 border-violet-200' },
  { id: 'arch', name: 'Domain-Driven Design', category: 'Architecture', iconName: 'GitMerge', description: 'Event-driven architecture, bounded contexts, microservices vs monoliths.', experienceLevel: 'Expert', yearsUsing: 7, featured: true, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
];

export const FEATURED_PROJECTS: EnterpriseProject[] = [
  {
    id: "omnistock",
    title: "OmniStock Enterprise",
    subtitle: "Global Supply Chain & Multi-Warehouse ERP Platform",
    category: "Enterprise SaaS",
    badge: "Enterprise SaaS",
    description: "A high-performance inventory synchronization platform processing 120,000 barcode scans/min across 42 global distribution centers with automated stock reordering and low-latency audit logs.",
    problemSolved: "Legacy inventory tools suffered from 15-minute sync delays, causing frequent over-selling during flash sales and manual reconciliations that cost $400k annually.",
    architectureSummary: "Built on Django Ninja & Redis async task pipelines with event-driven WebSockets and PostgreSQL partitioned tables.",
    challenges: [
      "Optimizing PostgreSQL deadlocks during multi-region bulk order allocations.",
      "Ensuring zero data loss across spotty barcode scanner Wi-Fi connections in warehouse facilities.",
      "Achieving sub-50ms query response times on a 250M row transaction ledger table."
    ],
    features: [
      "Real-time stocking heatmap visualizer with interactive canvas controls",
      "Automated vendor Purchase Order auto-generation powered by demand forecasting",
      "Offline-first PWA scanning client with local IndexedDB queueing",
      "RBAC permissions matrix with immutable audit logs"
    ],
    metrics: [
      { label: "Processing Speed", value: "65%", change: "Faster inventory processing", icon: "Zap" },
      { label: "Active Facilities", value: "42", change: "Global warehouses synced", icon: "Globe" },
      { label: "Uptime SLA", value: "99.99%", change: "Zero unplanned downtime", icon: "Shield" },
      { label: "Annual Savings", value: "$420k+", change: "Reduced inventory shrinkage", icon: "Trophy" }
    ],
    techStack: ["Python", "Django Ninja", "React 19", "TypeScript", "PostgreSQL", "Redis", "Docker", "Kubernetes", "Tailwind CSS"],
    role: "Lead Full Stack & Systems Architect",
    featured: true,
    image: "inventory",
    liveDemoUrl: "https://example.com/omnistock",
    githubUrl: "https://github.com/alexrivers/omnistock-core",
    caseStudy: {
      executiveSummary: "OmniStock reduced inventory discrepancy rates from 4.2% down to 0.03% across 42 logistics hubs while handling peak Black Friday volume of 1.4M events/day.",
      systemDiagramText: `[Warehouse Scanners] ──WebSocket──> [FastAPI/Django Ingress]
                                        │
                                 [Redis Stream Queue]
                                        │
                         ┌──────────────┴──────────────┐
                         ▼                             ▼
                [Celery Worker Cluster]       [PostgreSQL Partitioned DB]
                         │                             │
                         └──────────────┬──────────────┘
                                        ▼
                            [React Dashboard UI]`,
      apiSampleSnippet: `@router.post("/inventory/scan", response=InventoryScanSchema)
async def process_warehouse_scan(request, payload: ScanRequest):
    # Idempotent scan processing with distributed Redis lock
    async with redis_lock(f"stock_lock:{payload.sku_id}"):
        record = await InventoryService.allocate_stock(
            sku=payload.sku_id,
            warehouse_id=payload.facility_id,
            qty=payload.delta,
            user_id=request.auth.id
        )
        await broadcast_websocket(f"facility:{payload.facility_id}", record)
        return record`,
      benchmarks: [
        { name: "p99 API Latency", score: "28ms", note: "Tested under 10k concurrent req/sec" },
        { name: "Database Partition Throughput", score: "14,500 ops/sec", note: "Write throughput on NVMe SSD cluster" },
        { name: "Frontend Frame Rate", score: "60 FPS", note: "Virtual scrolling 100k items in React" }
      ],
      architectureHighlights: [
        "Implemented PostgreSQL table partitioning by month and warehouse ID to maintain indexing efficiency.",
        "Created an optimistic UI update model in React for instant scanner feedback with background queue sync.",
        "Integrated Prometheus metrics endpoints to monitor Celery task worker backlog queues."
      ]
    }
  },
  {
    id: "pulseledger",
    title: "PulseLedger Engine",
    subtitle: "Multi-Tenant Financial Audit & Double-Entry Accounting Platform",
    category: "FinTech",
    badge: "FinTech Architecture",
    description: "An enterprise-grade, immutable double-entry ledger platform handling $1.8B in annual transaction volume with cryptographic transaction hashing and real-time reconciliation.",
    problemSolved: "Financial teams were spending 12 days at end-of-month manually verifying sub-ledger transactions across multi-currency Stripe, wire, and bank feeds.",
    architectureSummary: "FastAPI REST/gRPC backend backed by TimescaleDB time-series data, Redis distributed caching, and Next.js reactive reporting dashboard.",
    challenges: [
      "Preventing floating point precision drift across 18 fiat and cryptocurrency exchange rate pairs.",
      "Guaranteeing atomic, ACID-compliant ledger balanced entries under heavy parallel batch uploads.",
      "Building SOC2 Type II compliant immutable audit trails."
    ],
    features: [
      "Cryptographic transaction hash chain verification for fraud prevention",
      "Automated bank feed reconciliation with fuzzy matching algorithms",
      "Multi-currency conversion with real-time ECB exchange rate ingestion",
      "Automated tax compliance export reports (CSV, JSON, GAAP format)"
    ],
    metrics: [
      { label: "Annual Volume", value: "$1.8B+", change: "Processed securely", icon: "Shield" },
      { label: "Closing Time", value: "12d → 2h", change: "92% reduction in month-end close", icon: "Zap" },
      { label: "Accuracy Rate", value: "99.999%", change: "Zero ledger imbalance", icon: "Trophy" },
      { label: "Active Tenants", value: "1,200+", change: "Mid-market & enterprise clients", icon: "Users" }
    ],
    techStack: ["FastAPI", "Python", "React", "TypeScript", "TimescaleDB", "Redis", "Kafka", "AWS ECS", "Tailwind CSS"],
    role: "Senior Backend Engineer & Tech Lead",
    featured: true,
    image: "accounting",
    liveDemoUrl: "https://example.com/pulseledger",
    githubUrl: "https://github.com/alexrivers/pulseledger-core",
    caseStudy: {
      executiveSummary: "PulseLedger transformed a 12-day manual month-end reconciliation process into an automated 2-hour digital stream, serving 1,200+ financial controllers.",
      systemDiagramText: `[Bank / Stripe Webhooks] ──> [Kafka Ingestion Topic]
                                        │
                               [FastAPI Validation Node]
                                        │
                        ┌───────────────┴───────────────┐
                        ▼                               ▼
               [Ledger Hash Verification]      [TimescaleDB Time-Series]
                        │                               │
                        └───────────────┬───────────────┘
                                        ▼
                         [Real-time Accounting UI]`,
      apiSampleSnippet: `class DoubleEntryTransaction(BaseModel):
    journal_id: UUID
    entries: List[LedgerEntry]

    @model_validator(mode='after')
    def check_zero_sum_balance(self) -> 'DoubleEntryTransaction':
        debits = sum(e.amount for e in self.entries if e.entry_type == 'DEBIT')
        credits = sum(e.amount for e in self.entries if e.entry_type == 'CREDIT')
        if debits != credits:
            raise ValueError(f"Ledger unbalanced: Debits ({debits}) != Credits ({credits})")
        return self`,
      benchmarks: [
        { name: "Transaction Hash Verify", score: "1.2ms", note: "Per entry verification" },
        { name: "Batch Upload Processing", score: "50,000 records/sec", note: "Kafka consumer thread pool" },
        { name: "Report Generation Time", score: "< 800ms", note: "10-year historic GAAP summary" }
      ],
      architectureHighlights: [
        "Enforced strict 128-bit Decimal precision types across Python and PostgreSQL schemas to eliminate rounding errors.",
        "Implemented Kafka partition keys by tenant ID to ensure ordered event execution per account.",
        "Designed a custom web dashboard in React with instant financial ratio charts using Recharts."
      ]
    }
  },
  {
    id: "aegisops",
    title: "AegisOps Security Cloud",
    subtitle: "Cloud Infrastructure Anomaly & Threat Detection Platform",
    category: "Cloud Security",
    badge: "Cloud Security & AI",
    description: "A continuous security posture management (CSPM) and threat detection suite scanning Kubernetes clusters, IAM policies, and cloud configurations across AWS and Google Cloud.",
    problemSolved: "SecOps teams were overwhelmed by 15,000+ weekly un-prioritized security alerts across multi-cloud environments, causing critical misconfigurations to go unnoticed.",
    architectureSummary: "Python/Go event streaming collectors feeding Gemini AI threat analysis models and a high-density React observability matrix.",
    challenges: [
      "Parsing heterogeneous CloudTrail and GCP Audit Logs in real-time.",
      "Suppressing noise and false positives using Gemini AI contextual analysis.",
      "Maintaining under 3-second alert latency from threat event to PagerDuty/Slack notification."
    ],
    features: [
      "Real-time Kubernetes RBAC and network policy risk assessment",
      "Gemini AI auto-remediation suggestion engine with code diff generation",
      "Interactive multi-cloud asset dependency topology graph",
      "Automated Compliance Benchmarking (CIS, SOC2, HIPAA, ISO 27001)"
    ],
    metrics: [
      { label: "Alert Noise", value: "-78%", change: "Filtered false positives", icon: "Shield" },
      { label: "Cloud Assets", value: "350k+", change: "Monitored continuously", icon: "Cloud" },
      { label: "Detection SLA", value: "< 2.4s", change: "Real-time threat ingress", icon: "Zap" },
      { label: "Compliance Pass", value: "99.4%", change: "Average audit score", icon: "Trophy" }
    ],
    techStack: ["Python", "FastAPI", "React", "TypeScript", "Google Cloud", "Gemini AI API", "Docker", "Go", "PostgreSQL"],
    role: "Principal Architect & Creator",
    featured: true,
    image: "security",
    liveDemoUrl: "https://example.com/aegisops",
    githubUrl: "https://github.com/alexrivers/aegisops-security",
    caseStudy: {
      executiveSummary: "AegisOps monitors 350,000+ cloud resources for enterprise customers, reducing high-priority security triage time from 4 hours down to 8 minutes.",
      systemDiagramText: `[CloudTrail / Audit Logs] ──> [Pub/Sub Event Bus]
                                       │
                              [Go Agent Collectors]
                                       │
                             [Gemini AI Analysis Node]
                                       │
                       ┌───────────────┴───────────────┐
                       ▼                               ▼
               [PostgreSQL Risk Log]          [WebSocket React Matrix]`,
      apiSampleSnippet: `async def analyze_security_event(event: CloudAuditEvent) -> ThreatReport:
    prompt = f"""
    Analyze the following AWS/GCP audit log for privilege escalation or unauthorized egress:
    {event.raw_json}
    Return JSON matching schema: {ThreatReport.model_json_schema()}
    """
    response = await ai_client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=GenerateContentConfig(response_mime_type="application/json")
    )
    return ThreatReport.model_validate_json(response.text)`,
      benchmarks: [
        { name: "Gemini Analysis Latency", score: "420ms", note: "Average response per incident payload" },
        { name: "Log Ingestion Rate", score: "120,000 events/sec", note: "Peak throughput during stress testing" },
        { name: "Topology Graph Render", score: "60 FPS", note: "D3/SVG graph with 5,000 active nodes" }
      ],
      architectureHighlights: [
        "Utilized Gemini 2.5 Flash with structured JSON output schemas to guarantee type-safe AI threat classifications.",
        "Created an interactive visual cloud topology map using custom SVG layout algorithms in React.",
        "Configured GCP Cloud Run autoscaling with zero-scale down during low-traffic night windows."
      ]
    }
  },
  {
    id: "synthmind",
    title: "SynthMind AI Knowledge Graph",
    subtitle: "Multi-Modal RAG Platform & Neural Document Search",
    category: "AI Systems",
    badge: "AI Systems & RAG",
    description: "An enterprise knowledge discovery engine turning unstructured PDFs, Google Docs, Notion, and codebase repos into queryable vector knowledge graphs with citations.",
    problemSolved: "R&D engineers were spending 6+ hours weekly searching across fragmented documentation, leading to duplicated engineering work.",
    architectureSummary: "FastAPI, Python Async processing, Qdrant Vector DB, Gemini Embeddings, and React 19 interactive chat layout.",
    challenges: [
      "Chunking complex multi-page PDF tables without losing structural semantics.",
      "Eliminating AI hallucinations in technical code documentation generation.",
      "Providing precise inline citations linking directly to exact source page numbers."
    ],
    features: [
      "Hybrid Semantic & Sparse Keyword Search (BM25 + HNSW vector index)",
      "Multi-modal document parser supporting diagrams, tables, and code snippets",
      "Strict data privacy with tenant-isolated vector namespaces",
      "Interactive graph viewer exploring inter-document relationships"
    ],
    metrics: [
      { label: "Search Accuracy", value: "96.4%", change: "Precision @ K=5 retrieval", icon: "Brain" },
      { label: "Doc Processing", value: "1,200/hr", change: "Automated chunking speed", icon: "Zap" },
      { label: "User Time Saved", value: "5.5 hrs", change: "Per engineer weekly", icon: "Trophy" },
      { label: "Indexed Docs", value: "4.2M+", change: "Enterprise documents queryable", icon: "Globe" }
    ],
    techStack: ["Python", "FastAPI", "React", "TypeScript", "Qdrant", "Gemini API", "Docker", "PostgreSQL", "Tailwind CSS"],
    role: "Full Stack AI Engineer",
    featured: false,
    image: "ai_rag",
    liveDemoUrl: "https://example.com/synthmind",
    githubUrl: "https://github.com/alexrivers/synthmind-rag",
    caseStudy: {
      executiveSummary: "SynthMind AI indexes over 4.2 million enterprise documents across 18 Fortune 500 organizations, enabling instant semantic search with strict source verification.",
      systemDiagramText: `[PDF / Docs Upload] ──> [Async Chunking Pipeline]
                                     │
                          [Gemini Embedding API]
                                     │
                             [Qdrant Vector DB]
                                     │
                   ┌─────────────────┴─────────────────┐
                   ▼                                   ▼
          [Hybrid RAG Search]              [React Citation Interface]`,
      apiSampleSnippet: `async def query_knowledge_graph(question: str, tenant_id: str):
    # 1. Generate Query Vector
    vector = await get_gemini_embedding(question)
    # 2. Search Qdrant with tenant filter
    hits = await qdrant.search(
        collection="enterprise_docs",
        query_vector=vector,
        query_filter=Filter(must=[FieldCondition(key="tenant_id", match=MatchValue(value=tenant_id))]),
        limit=5
    )
    # 3. Stream Gemini Response with Citations
    return await generate_rag_stream(question, hits)`,
      benchmarks: [
        { name: "Vector Search Latency", score: "14ms", note: "Over 4 million vectors in Qdrant" },
        { name: "RAG First Token Time", score: "340ms", note: "End-to-end streaming response" },
        { name: "Embedding Batch Speed", score: "250 pages/min", note: "Parallel GPU embedding queue" }
      ],
      architectureHighlights: [
        "Implemented custom reciprocal rank fusion (RRF) combining sparse keyword matching and dense vector search.",
        "Built a responsive React UI featuring code highlighting, markdown rendering, and collapsible citation drawers.",
        "Configured Redis cache for frequent duplicate queries, dropping latency to 2ms."
      ]
    }
  },
  {
    id: "edupulse",
    title: "EduPulse Higher Ed Campus ERP",
    subtitle: "Complete University Administration & Learning Management System",
    category: "EdTech",
    badge: "EdTech System",
    description: "A comprehensive university management system handling course registrations, tuition billing, grading matrices, and student portals for 45,000 active university students.",
    problemSolved: "Legacy campus software crashed during course enrollment registration hours, leaving 12,000 students unable to register for required classes.",
    architectureSummary: "Django, PostgreSQL, Redis Celery queues, React frontend with responsive mobile student portal.",
    challenges: [
      "Handling 8,000 concurrent course checkout submissions within a 60-second window.",
      "Calculating complex GPA matrix rules across 200+ degree programs.",
      "Complying with FERPA privacy regulations and strict data encryption standards."
    ],
    features: [
      "High-throughput course enrollment queue with virtual waiting room",
      "Interactive grade distribution heatmaps and degree progress visualizer",
      "Integrated tuition payment gateway with automated financial aid disbursement",
      "Mobile-first student portal with instant push notifications"
    ],
    metrics: [
      { label: "Enrollment Peak", value: "8,500/min", change: "Handled without crash", icon: "Zap" },
      { label: "Students Served", value: "45,000", change: "Across 4 main campuses", icon: "Users" },
      { label: "Load Reduction", value: "82%", change: "Lower server CPU usage", icon: "Shield" },
      { label: "Student Rating", value: "4.9/5.0", change: "User satisfaction score", icon: "Trophy" }
    ],
    techStack: ["Python", "Django", "React", "TypeScript", "PostgreSQL", "Redis", "Celery", "Docker", "Tailwind CSS"],
    role: "Senior Full Stack Engineer",
    featured: false,
    image: "edtech",
    liveDemoUrl: "https://example.com/edupulse",
    githubUrl: "https://github.com/alexrivers/edupulse-erp",
    caseStudy: {
      executiveSummary: "EduPulse replaced 3 legacy systems at State University, processing $85M in annual tuition payments and providing a seamless course registration experience.",
      systemDiagramText: `[Student Browser] ──> [Redis Queue / Waiting Room]
                                   │
                         [Django Worker Pool]
                                   │
                      [PostgreSQL Transaction DB]`,
      apiSampleSnippet: `@transaction.atomic
def register_course_seat(student_id, course_id):
    # Lock row to prevent over-enrollment
    course = Course.objects.select_for_update().get(id=course_id)
    if course.enrolled_count >= course.max_capacity:
        raise EnrollmentFullException("Course is fully booked")
    
    Registration.objects.create(student_id=student_id, course=course)
    course.enrolled_count += 1
    course.save()`,
      benchmarks: [
        { name: "Concurrent Lock Capacity", score: "2,400 locks/sec", note: "Row-level DB lock performance" },
        { name: "Page Load Speed", score: "320ms", note: "Student portal dashboard" },
        { name: "Database Index Hit Ratio", score: "99.8%", note: "Optimized B-tree indexes" }
      ],
      architectureHighlights: [
        "Utilized PostgreSQL `SELECT FOR UPDATE` pessimistic locking to guarantee no double-booking during enrollment.",
        "Built a real-time degree progress bar component in React calculating completed credits against degree requirements.",
        "Implemented Redis session caching for quick student authorization checks."
      ]
    }
  },
  {
    id: "auraprop",
    title: "AuraProp Asset Intelligence",
    subtitle: "Commercial Real Estate Valuation & Portfolio Asset Manager",
    category: "PropTech",
    badge: "PropTech & Spatial Data",
    description: "An analytics platform for institutional real estate investors mapping property values, rental yields, foot traffic patterns, and environmental risk factors across 1.2M commercial properties.",
    problemSolved: "Real estate acquisition analysts were relying on static spreadsheets updated quarterly, missing rapid neighborhood price shifts.",
    architectureSummary: "Django, PostGIS spatial queries, React, Mapbox GL JS integrations, Celery data scrapers.",
    challenges: [
      "Querying million-record geospatial shapefiles in under 100ms.",
      "Synthesizing demographic, foot traffic, and tax assessment data feeds.",
      "Rendering smooth interactive Mapbox vector map layers."
    ],
    features: [
      "Interactive PostGIS spatial radius and polygon polygon searches",
      "Automated DCF (Discounted Cash Flow) financial model calculations",
      "Environmental climate risk overlay maps (flood, fire, heat island)",
      "PDF Investment Memorandum auto-generation with charts"
    ],
    metrics: [
      { label: "Properties Tracked", value: "1.2M+", change: "Nationwide coverage", icon: "Globe" },
      { label: "Query Speed", value: "45ms", change: "PostGIS spatial searches", icon: "Zap" },
      { label: "Portfolio Value", value: "$4.5B", change: "Assets under analysis", icon: "Shield" },
      { label: "Analyst Time Saved", value: "75%", change: "Faster deal underwriting", icon: "Trophy" }
    ],
    techStack: ["Python", "Django", "React", "TypeScript", "PostgreSQL", "PostGIS", "Redis", "Mapbox", "AWS"],
    role: "Full Stack Engineer & GIS Lead",
    featured: false,
    image: "proptech",
    liveDemoUrl: "https://example.com/auraprop",
    githubUrl: "https://github.com/alexrivers/auraprop-gis",
    caseStudy: {
      executiveSummary: "AuraProp empowers commercial real estate funds managing $4.5B in portfolio assets to evaluate acquisitions 4x faster with live spatial intelligence.",
      systemDiagramText: `[Mapbox Map UI] ──> [Django PostGIS Endpoint]
                               │
                       [ST_DWithin Query]
                               │
                   [PostgreSQL / Spatial Index]`,
      apiSampleSnippet: `def search_nearby_properties(lat: float, lng: float, radius_meters: int = 2000):
    user_location = Point(lng, lat, srid=4326)
    return Property.objects.filter(
        location__distance_lte=(user_location, D(m=radius_meters))
    ).annotate(
        distance=Distance('location', user_location)
    ).order_by('distance')[:50]`,
      benchmarks: [
        { name: "Spatial Index Speed", score: "18ms", note: "GIST index on 1.2M property points" },
        { name: "Map Rendering FPS", score: "60 FPS", note: "WebGL layer with 10k vector tiles" },
        { name: "Report PDF Export", score: "1.4s", note: "High-resolution multi-page PDF" }
      ],
      architectureHighlights: [
        "Configured PostGIS GIST indexes for ultra-fast spatial bounding box queries.",
        "Designed a custom React financial modeling calculator with instant recalculation on property variable sliders.",
        "Automated background web scrapers using Celery to update public tax assessor records weekly."
      ]
    }
  }
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "vercel",
    role: "Principal Cloud Architect & Tech Lead",
    company: "Vercel / Cloud Core Systems",
    location: "San Francisco, CA (Remote)",
    period: "2023 — Present",
    type: "Leadership",
    logoText: "▲",
    logoBg: "bg-neutral-900 text-white",
    summary: "Leading backend infrastructure initiatives for Edge Functions, Serverless Build Pipelines, and developer platform APIs.",
    responsibilities: [
      "Architected Next.js Server Action execution environments handling 1.5B monthly invocations with <15ms cold start times.",
      "Designed event-driven telemetry pipeline in Go and Python processing 45TB of daily build logs.",
      "Mentored a team of 14 senior frontend and backend engineers, instituting architectural RFC processes."
    ],
    keyImpact: [
      "Reduced infrastructure compute costs by $1.4M annually through rust-based worker optimizations.",
      "Achieved 99.999% SLA availability during global product launches.",
      "Pioneered Gemini AI RAG documentation agent for Vercel developer dashboard."
    ],
    technologies: ["TypeScript", "Next.js", "Python", "Go", "Kubernetes", "Google Cloud", "Redis", "Docker"]
  },
  {
    id: "stripe",
    role: "Senior Staff Backend Engineer",
    company: "Stripe",
    location: "San Francisco, CA",
    period: "2021 — 2023",
    type: "Full-time",
    logoText: "S",
    logoBg: "bg-indigo-600 text-white",
    summary: "Engineered core transaction ledger microservices and multi-currency payout processing pipelines.",
    responsibilities: [
      "Built resilient distributed lock manager in Redis & Python for atomic double-entry ledger transactions.",
      "Designed zero-downtime PostgreSQL database migration tooling for 100M+ row tables.",
      "Collaborated with security teams on PCI-DSS Level 1 compliance and automated secret rotation."
    ],
    keyImpact: [
      "Processed $1.2B in annual ledger transactions with zero financial discrepancies.",
      "Decreased API p99 latency from 180ms to 42ms for global charge endpoints.",
      "Authored 8 internal engineering RFCs adopted across 200+ engineers."
    ],
    technologies: ["Python", "Django", "FastAPI", "PostgreSQL", "Redis", "AWS EKS", "Docker", "Kafka"]
  },
  {
    id: "datadog",
    role: "Lead Full Stack Software Engineer",
    company: "Datadog",
    location: "New York, NY (Hybrid)",
    period: "2018 — 2021",
    type: "Full-time",
    logoText: "DD",
    logoBg: "bg-purple-700 text-white",
    summary: "Developed high-density metrics dashboards, log monitoring canvas tools, and alerting microservices.",
    responsibilities: [
      "Built interactive log viewer canvas in React 17 handling 100,000 active streaming log lines without UI lag.",
      "Migrated monolithic Python backend to async FastAPI microservices.",
      "Optimized query performance for time-series metrics databases."
    ],
    keyImpact: [
      "Improved log search response times by 68% for enterprise accounts.",
      "Scaled real-time dashboard WebSocket streaming to 500k concurrent connections.",
      "Received Datadog Engineering Excellence Award in 2020."
    ],
    technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "TimescaleDB", "Docker"]
  },
  {
    id: "shopify",
    role: "Software Engineer",
    company: "Shopify",
    location: "Ottawa, ON / Remote",
    period: "2016 — 2018",
    type: "Full-time",
    logoText: "SH",
    logoBg: "bg-emerald-600 text-white",
    summary: "Contributed to merchant checkout systems, order management APIs, and partner app ecosystem integrations.",
    responsibilities: [
      "Developed high-availability REST & GraphQL endpoints for checkout order processing.",
      "Implemented automated background batch processing with Redis and task workers.",
      "Participated in 24/7 on-call rotations during Black Friday / Cyber Monday mega sales."
    ],
    keyImpact: [
      "Maintained 100% uptime during Black Friday peak volume of 80,000 orders/minute.",
      "Reduced merchant dashboard initial page load time by 45%.",
      "Created 12 open-source Ruby/Python SDK plugins for the developer platform."
    ],
    technologies: ["Python", "Django", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"]
  }
];

export const PINNED_REPOS: PinnedRepo[] = [
  {
    id: "repo-1",
    name: "django-fast-ninja",
    description: "High-throughput async extension for Django Ninja with automated Pydantic v2 schema generation and OpenAPI 3.1 docs.",
    stars: 1840,
    forks: 245,
    primaryLanguage: "Python",
    languageColor: "bg-blue-500",
    tags: ["Django", "FastAPI", "Pydantic", "Async"],
    githubUrl: "https://github.com/alexrivers/django-fast-ninja",
    codeSnippet: `from django_fast_ninja import NinjaAPI, ModelSchema
from .models import Order

api = NinjaAPI(title="High Performance Order API")

class OrderSchema(ModelSchema):
    class Config:
        model = Order
        model_fields = ['id', 'total_amount', 'status', 'created_at']

@api.get("/orders/{order_id}", response=OrderSchema)
async def get_order(request, order_id: str):
    return await Order.objects.aget(id=order_id)`
  },
  {
    id: "repo-2",
    name: "react-canvas-observability",
    description: "Zero-dependency virtualized 60fps log and time-series canvas viewer component for React 19.",
    stars: 1210,
    forks: 142,
    primaryLanguage: "TypeScript",
    languageColor: "bg-sky-500",
    tags: ["React", "TypeScript", "Canvas", "Performance"],
    githubUrl: "https://github.com/alexrivers/react-canvas-observability",
    codeSnippet: `import { LogCanvasViewer } from 'react-canvas-observability';

export function ServerLogStream({ logs }) {
  return (
    <LogCanvasViewer
      data={logs}
      rowHeight={22}
      theme="clean-light"
      onRowSelect={(log) => console.log('Selected:', log)}
      enableSearch
    />
  );
}"`
  },
  {
    id: "repo-3",
    name: "k8s-autoscale-operator",
    description: "Lightweight Kubernetes CRD operator in Go that autoscales deployments based on custom Redis queue lag metrics.",
    stars: 890,
    forks: 98,
    primaryLanguage: "Go",
    languageColor: "bg-cyan-500",
    tags: ["Kubernetes", "Go", "Docker", "DevOps"],
    githubUrl: "https://github.com/alexrivers/k8s-autoscale-operator",
    codeSnippet: `package main

import (
    "context"
    "fmt"
    "github.com/alexrivers/k8s-autoscale/pkg/autoscaler"
)

func main() {
    ctx := context.Background()
    fmt.Println("Starting Queue Autoscaler Operator...")
    autoscaler.StartQueueWatch(ctx, "redis://localhost:6379", 100)
}`
  },
  {
    id: "repo-4",
    name: "gemini-rag-toolkit",
    description: "Production-ready Python toolkit for document chunking, Qdrant vector indexing, and Gemini 2.5 streaming RAG.",
    stars: 1520,
    forks: 310,
    primaryLanguage: "Python",
    languageColor: "bg-blue-500",
    tags: ["Python", "Gemini AI", "Vector DB", "RAG"],
    githubUrl: "https://github.com/alexrivers/gemini-rag-toolkit",
    codeSnippet: `from gemini_rag import RAGPipeline, VectorStore

rag = RAGPipeline(
    gemini_api_key=os.getenv("GEMINI_API_KEY"),
    vector_db=VectorStore(collection="tech_docs")
)

async for chunk in rag.stream_answer("How do PostgreSQL BRIN indexes work?"):
    print(chunk.text, end="", flush=True)`
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    title: "Scaling Django Applications to 10M Requests/Day: Lessons From the Trenches",
    slug: "scaling-django-to-10m-requests",
    excerpt: "Architectural patterns for database connection pooling, Gunicorn worker sizing, async views, and ORM query optimization in high-volume production.",
    date: "July 12, 2026",
    readTime: "8 min read",
    category: "Backend Engineering",
    tags: ["Python", "Django", "PostgreSQL", "Performance", "System Design"],
    featured: true,
    contentMarkdown: `
# Scaling Django Applications to 10M Requests/Day

When developers say "Django doesn't scale," what they usually mean is "un-indexed ORM queries and synchronous database calls don't scale." Django has powered some of the largest web platforms in the world (Instagram, Pinterest, Disqus). In this article, I share the exact production blueprint used to scale a Django application to handle over 10 million daily requests with sub-50ms latency.

---

## 1. Eliminate N+1 Database Queries
The most common performance bottleneck in Django is silent N+1 query execution. Always audit your endpoints using Django Debug Toolbar or custom middleware logging.

### Bad Pattern (N+1 Query Trigger):
\`\`\`python
# Triggers 1 query for orders + N queries for users!
orders = Order.objects.filter(status='PENDING')
for order in orders:
    print(order.user.email)
\`\`\`

### Optimized Pattern:
\`\`\`python
# Triggers exactly 1 SQL JOIN query!
orders = Order.objects.filter(status='PENDING').select_related('user')
for order in orders:
    print(order.user.email)
\`\`\`

---

## 2. Leverage Async Views & Django Ninja
Django 4.2+ and 5.0+ introduced full async ORM support. By switching heavy I/O endpoints to async function views or Django Ninja, you allow Python's event loop to handle thousands of concurrent idle requests without thread starvation.

\`\`\`python
from ninja import NinjaAPI

api = NinjaAPI()

@api.get("/stats")
async def get_dashboard_stats(request):
    # Async DB fetch non-blocking execution
    active_count = await User.objects.filter(is_active=True).acount()
    return {"active_users": active_count}
\`\`\`

---

## 3. Database Connection Pooling with PgBouncer
Without connection pooling, Django creates a fresh TCP connection to PostgreSQL for every worker thread. Under 10,000 concurrent users, PostgreSQL will exhaust its \`max_connections\` limit and crash.

Always deploy **PgBouncer** in \`transaction\` mode in front of PostgreSQL. This allows 50 Postgres connections to serve 5,000 active Django web workers seamlessly.

---

## Summary Checklist
- Use \`select_related\` for ForeignKeys and \`prefetch_related\` for ManyToMany fields.
- Wrap external third-party API calls in async tasks using Celery or Redis Queues.
- Cache hot read-only endpoints in Redis with a 60-second TTL.
- Monitor your p99 latencies using Prometheus and Datadog.
    `
  },
  {
    id: "art-2",
    title: "Building Resilient Event-Driven Microservices in Python with Kafka & FastAPI",
    slug: "event-driven-python-kafka-fastapi",
    excerpt: "How to implement the Transactional Outbox pattern, idempotent message handlers, and schema versioning for distributed microservices.",
    date: "June 28, 2026",
    readTime: "11 min read",
    category: "Architecture",
    tags: ["Python", "FastAPI", "Kafka", "Microservices", "Architecture"],
    featured: true,
    contentMarkdown: `
# Building Resilient Event-Driven Microservices in Python

In distributed architectures, direct HTTP REST calls between microservices create fragile, tightly coupled systems. If Service B is down, Service A fails. Event-driven architecture with Apache Kafka decouples services, ensuring high reliability even during partial outages.

---

## The Transactional Outbox Pattern
One of the hardest problems in distributed systems is updating a local database and publishing an event to Kafka atomically. If your service writes to Postgres but crashes before sending to Kafka, your system becomes inconsistent.

### The Solution:
1. Write the business entity AND an \`outbox_event\` record inside a single database transaction.
2. A separate background publisher process reads from the \`outbox_event\` table and pushes to Kafka.
3. Once acknowledged by Kafka, mark the outbox record as processed.

\`\`\`python
@transaction.atomic
def create_user_account(user_data):
    user = User.objects.create(**user_data)
    OutboxEvent.objects.create(
        event_type="USER_CREATED",
        payload={"user_id": str(user.id), "email": user.email}
    )
    return user
\`\`\`

---

## Idempotence: Handling Duplicate Messages
Kafka guarantees *at-least-once* message delivery, meaning your consumer WILL receive duplicate events occasionally. Every consumer handler must be idempotent using a processed message tracking table:

\`\`\`python
async def handle_payment_event(event: PaymentEvent):
    if await ProcessedEvent.objects.filter(event_id=event.id).aexists():
        logger.info(f"Event {event.id} already processed. Skipping.")
        return

    # Process payment logic...
    await ProcessedEvent.objects.acreate(event_id=event.id)
\`\`\`

---

## Conclusion
Event-driven systems require disciplined design around outbox patterns and message idempotence. When implemented correctly, your platform can survive total zone outages without losing a single transaction.
    `
  },
  {
    id: "art-3",
    title: "React 19 Server Components vs. Client State: A Staff Engineer's Guide",
    slug: "react-19-server-components-guide",
    excerpt: "Clear mental models for deciding where state belongs, avoiding prop drilling, and optimizing bundle size in modern React applications.",
    date: "May 19, 2026",
    readTime: "7 min read",
    category: "Frontend Development",
    tags: ["React", "TypeScript", "Next.js", "Performance"],
    featured: false,
    contentMarkdown: `
# React 19 Server Components vs. Client State

React 19 fundamentally reshapes how we think about web applications by separating components into Server Components (rendered once on the server) and Client Components (interactive elements with browser DOM state).

---

## The Rule of Thumb
- **Default to Server Components** for data fetching, static UI rendering, and security-sensitive database calls.
- **Use Client Components (\`'use client'\`) ONLY when** you need state (\`useState\`, \`useReducer\`), event listeners (\`onClick\`, \`onChange\`), browser APIs, or custom hooks.

---

## Pushing Client State to the Leaves
Keep your client component boundary as small and low in the DOM tree as possible to minimize JS bundle size downloaded by the client browser.

\`\`\`tsx
// ✅ GOOD: Server component wrapper with tiny client toggle
export default async function ProductPage({ id }) {
  const product = await getProduct(id); // Server-side fetch
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      {/* Interactive button isolated to client leaf */}
      <AddToCartButton productId={product.id} />
    </div>
  );
}
\`\`\`

---

## Summary
By keeping data fetching on the server, you reduce JavaScript bundles by up to 70%, resulting in instant initial page paints and superior Google Lighthouse scores.
    `
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-aws",
    title: "AWS Certified Solutions Architect — Professional",
    issuer: "Amazon Web Services",
    issueDate: "2024 — 2027",
    credentialId: "AWS-PSA-948201",
    verificationUrl: "https://aws.amazon.com/verification",
    iconName: "CloudRain",
    skillsValidated: ["Multi-Region Architecture", "EKS Kubernetes", "IAM Governance", "Disaster Recovery"],
    badgeColor: "border-amber-200 bg-amber-50 text-amber-800"
  },
  {
    id: "cert-gcp",
    title: "Google Cloud Professional Cloud Architect",
    issuer: "Google Cloud",
    issueDate: "2023 — 2026",
    credentialId: "GCP-PCA-883920",
    verificationUrl: "https://cloud.google.com/certification",
    iconName: "Cloud",
    skillsValidated: ["GKE Clusters", "BigQuery Analytics", "Cloud Run", "Gemini AI Enterprise Integration"],
    badgeColor: "border-blue-200 bg-blue-50 text-blue-800"
  },
  {
    id: "cert-cka",
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation (CNCF)",
    issueDate: "2023 — 2026",
    credentialId: "LF-CKA-773910",
    verificationUrl: "https://cncf.io/certification/cka",
    iconName: "Server",
    skillsValidated: ["Cluster Networking", "Pod Security Policies", "Helm Deployments", "ETCD Backup"],
    badgeColor: "border-indigo-200 bg-indigo-50 text-indigo-800"
  },
  {
    id: "cert-sec",
    title: "CompTIA Security+ (SY0-701)",
    issuer: "CompTIA",
    issueDate: "2022 — Lifetime",
    credentialId: "COMP-SEC-554210",
    verificationUrl: "https://comptia.org",
    iconName: "Shield",
    skillsValidated: ["Zero-Trust Architecture", "Cryptography", "Penetration Testing", "SOC2 Controls"],
    badgeColor: "border-emerald-200 bg-emerald-50 text-emerald-800"
  }
];

export const AWARDS_ACHIEVEMENTS: AwardItem[] = [
  {
    id: "award-pycon",
    title: "Keynote Speaker @ PyCon US 2025",
    event: "PyCon US International Conference",
    year: "2025",
    category: "Speaking",
    description: "Delivered keynote session titled 'High-Performance Async Python at Scale: Lessons from 10 Billion Database Transactions' to an audience of 3,200 engineers.",
    impact: "Rated #1 top technical session of the conference.",
    iconName: "Trophy"
  },
  {
    id: "award-hackathon",
    title: "Global Winner — Google AI Hackathon 2024",
    event: "Google AI & Cloud Global Developer Challenge",
    year: "2024",
    category: "Hackathon",
    description: "Built AegisOps, an AI-powered cloud security threat detection engine using Gemini 2.5 and GCP Cloud Run in 48 hours.",
    impact: "Awarded $50,000 grand prize among 14,000 international participants.",
    iconName: "Sparkles"
  },
  {
    id: "award-mentoring",
    title: "Engineering Mentor of the Year",
    event: "Tech Leadership Alliance",
    year: "2023",
    category: "Mentoring",
    description: "Mentored 120+ early-career and underrepresented software engineers into Staff & Senior engineering roles at top tech companies.",
    impact: "94% career placement rate into tier-1 tech organizations.",
    iconName: "Heart"
  },
  {
    id: "award-opensource",
    title: "Top Open Source Maintainer Award",
    event: "Python Software Foundation",
    year: "2022",
    category: "Open Source",
    description: "Recognized for maintaining django-fast-ninja and contributing security patches to core Python ecosystem libraries.",
    impact: "Over 1.2 million PyPI package downloads worldwide.",
    iconName: "GitBranch"
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    quote: "Alex is one of those rare Staff-level engineers who can zoom out to design distributed multi-region cloud architectures and then zoom in to write pristine, sub-millisecond async Python code. A true multiplier for any engineering team.",
    author: "Elena Rostova",
    role: "VP of Engineering",
    company: "CloudScale Inc.",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    linkedInUrl: "https://linkedin.com"
  },
  {
    id: "test-2",
    quote: "When our core payment ledger was suffering from latency spikes and deadlocks during flash sales, Alex redesigned our database locking mechanism and Postgres partitioning. Our month-end close time plummeted from 12 days to 2 hours.",
    author: "Marcus Vance",
    role: "Chief Technology Officer",
    company: "FinPulse Financial",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    linkedInUrl: "https://linkedin.com"
  },
  {
    id: "test-3",
    quote: "Working alongside Alex at Vercel was a masterclass in software craft. He approaches every API endpoint with obsessive care for performance, accessibility, and developer experience. I would hire Alex again in a heartbeat.",
    author: "David Chen",
    role: "Principal Infrastructure Lead",
    company: "Vercel",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    linkedInUrl: "https://linkedin.com"
  }
];

export const CALENDAR_SLOTS = [
  { id: "slot-1", date: "Tomorrow", time: "10:00 AM PST", status: "Available" },
  { id: "slot-2", date: "Tomorrow", time: "02:30 PM PST", status: "Available" },
  { id: "slot-3", date: "Thursday", time: "11:15 AM PST", status: "Available" },
  { id: "slot-4", date: "Friday", time: "01:00 PM PST", status: "Available" },
];
