/* Central content source.
   Every claim below is grounded in the CV, public repositories, or dissertation.
   Project maturity is labelled honestly; employer proprietary infrastructure,
   internal setups, and confidential details are strictly omitted. */

export const PRODUCTION_URL = "https://www.abdelfetah-safiddine.com";

export const SITE = {
  url: PRODUCTION_URL,
  name: "Abdelfetah Safiddine",
  title: "Backend Lead Developer & Full-Stack Engineer",
  description:
    "Abdelfetah Safiddine is a Backend Lead Developer and Full-Stack Engineer specializing in Node.js, NestJS, TypeScript, API architecture, and applied AI systems.",
  ogImage: "/og/home.png",
};

export const PROFILE = {
  name: "Abdelfetah Safiddine",
  firstName: "Abdelfetah",
  lastName: "Safiddine",
  title: "Backend Lead Developer",
  secondaryTitle: "Full-Stack Engineer",
  roleLine: "Backend Lead Developer | Full-Stack Engineer",
  location: "Médéa, Algeria",
  timezone: "UTC+1",
  phone: "+213 659 235 442",
  email: "fettahsafi.6@gmail.com",
  availability: "Open to backend & full-stack roles",
  valueProp:
    "I design and operate production backends, multi-provider API integrations, and resilient full-stack systems. Currently leading backend engineering at Fennec Booking using Node.js and NestJS, integrating third-party travel providers, multi-payment APIs, and custom user workflows.",
  shortBio:
    "Backend Lead Developer at Fennec Booking specializing in Node.js, NestJS, TypeScript, and API architecture. Master's research in multi-agent LLM systems.",
  about: [
    "I care about building dependable backend systems: clean data architectures, resilient API integrations, and robust user workflows. At Fennec Booking, I lead backend engineering using Node.js and NestJS, integrating multi-payment APIs, connecting third-party travel suppliers (flights, hotels, transport) behind unified contracts, and designing custom user booking and notification workflows.",
    "My engineering background spans the full product lifecycle — React and React Native client applications, Node.js and NestJS backend services, TypeScript, and modern API architectures — alongside applied AI research. In my Master's dissertation, I designed and benchmarked a coordinated four-agent LLM pipeline for psychological assessment across 1,000 real-world queries. I am most effective where system design, API contracts, and user workflows must reliably align.",
  ],
  principles: [
    {
      title: "Unify the contract",
      body: "External provider APIs have diverse formats. The core engineering job is to shield the rest of the product behind one dependable, validated contract.",
    },
    {
      title: "Assume failure as default",
      body: "Network drops, supplier timeouts, and partial transactions belong in the fundamental system design — not in the post-mortem.",
    },
    {
      title: "Own the complete lifecycle",
      body: "True engineering ownership spans the architecture, endpoint design, background workflows, deployment, and the client application that consumes it.",
    },
  ],
};

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/abdelfetah-safiddine-46582b263/",
  github: "https://github.com/S-fetah",
  twitter: "https://x.com/abdelfetah78",
};

export const METRICS = [
  { value: "8", label: "travel verticals", note: "unified behind one platform API" },
  { value: "10k+", label: "registered users", note: "served on production platform" },
  { value: "4", label: "specialized agents", note: "coordinated dissertation LLM pipeline" },
  { value: "0.811", label: "cosine similarity", note: "evaluated on 1,000 clinical test queries" },
];

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

/* 6 structured skill categories organized by problem space and shipped experience */
export const SKILL_GROUPS = [
  {
    id: "backend",
    title: "Backend Engineering",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "FastAPI",
      "Go",
      "REST API design",
      "JWT & OAuth 2.0",
      "Socket.IO",
      "Background Queues",
    ],
    evidence: "Production backends · Travel commerce · API integrations",
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile Development",
    items: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "Tailwind CSS",
      "Expo",
      "Deep linking",
      "Responsive UI",
    ],
    evidence: "Web & mobile clients · Saha Mind app & clinician dashboard · FMD Store",
  },
  {
    id: "database",
    title: "Database & Data Architecture",
    items: [
      "PostgreSQL",
      "Prisma",
      "Redis",
      "MongoDB",
      "Supabase",
      "Firestore",
      "Relational schema design",
      "Query optimization",
    ],
    evidence: "Relational data modeling · Schema design · Multi-tenant SaaS",
  },
  {
    id: "integrations",
    title: "API Design & Integrations",
    items: [
      "Multi-payment APIs",
      "Third-party travel APIs",
      "Flight & hotel suppliers",
      "SendGrid",
      "Cloudinary",
      "Firebase",
      "HMAC request signing",
      "Swagger / OpenAPI",
    ],
    evidence: "Payment gateways · Third-party travel supplier aggregation · Notifications",
  },
  {
    id: "ai",
    title: "Applied AI & LLM Engineering",
    items: [
      "Python",
      "PyTorch",
      "Hugging Face",
      "LoRA fine-tuning",
      "RAG (LangChain + FAISS)",
      "DistilBERT",
      "Mistral 7B",
      "T5",
    ],
    evidence: "Master's dissertation (1,000 queries) · Applied LLM agent workflows",
  },
  {
    id: "devops",
    title: "Engineering & Development Tools",
    items: [
      "Linux / VPS",
      "Docker & Compose",
      "Nginx",
      "PM2",
      "GitHub Actions CI/CD",
      "Postman",
      "Sentry",
      "Git & GitHub",
    ],
    evidence: "Production deployments · Automated CI/CD · Operational monitoring",
  },
];

export const LANGUAGES = ["Arabic", "French", "English"];

export const EXPERIENCE = [
  {
    id: "fennec",
    role: "Backend Lead Developer",
    company: "Fennec Booking",
    period: "Oct 2025 — Present",
    summary:
      "Leading backend platform engineering with Node.js and NestJS: integrating third-party travel providers, multi-payment APIs, and custom user workflows.",
    achievements: [
      { value: "8", label: "travel verticals" },
      { value: "10k+", label: "registered users" },
      { value: "1", label: "unified API" },
    ],
    groups: [
      {
        title: "Backend architecture & API integration",
        bullets: [
          "Lead the design and development of core backend services using Node.js and NestJS for web and mobile client applications.",
          "Integrated third-party flight, hotel, and travel provider APIs into standardized, cohesive backend contracts.",
        ],
      },
      {
        title: "Multi-payment APIs & transaction workflows",
        bullets: [
          "Integrated multi-payment gateways, building secure checkout, transaction validation, and customer wallet workflows.",
          "Engineered resilient transactional state machines ensuring price validation and consistent booking records.",
        ],
      },
      {
        title: "Custom user workflows & platform reliability",
        bullets: [
          "Designed full custom user workflows from search and availability checks to booking confirmation and automated notifications.",
          "Implemented asynchronous background processing for reliable task execution and real-time customer messaging.",
        ],
      },
    ],
    stack: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "REST APIs",
      "Payment Gateways",
      "PostgreSQL",
      "Docker",
    ],
    caseStudy: "/work/fennec-booking",
  },
  {
    id: "dissertation",
    role: "Master's Researcher in Applied AI & Systems",
    company: "Yahia Farès University of Médéa",
    period: "2023 — 2025",
    summary:
      "Conducted Master's research on coordinating specialized LLM agents for clinical psychological triage and documentation.",
    bullets: [
      "Designed and implemented a 4-agent LLM pipeline (T5, fine-tuned LLaMA 3.2 with LoRA & FAISS RAG, DistilBERT, quantized Mistral 7B) orchestrated via FastAPI.",
      "Evaluated the multi-agent system against baseline architectures across 1,000 real-world sample test pairs, achieving 0.811 cosine similarity.",
      "Built a companion React Native patient mobile client and a Next.js practitioner dashboard for clinical oversight.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LLaMA 3.2 (LoRA)",
      "FAISS",
      "DistilBERT",
      "Mistral 7B",
      "React Native",
      "Next.js",
    ],
    caseStudy: "/work/saha-mind",
  },
  {
    id: "freelance",
    role: "Freelance Full-Stack Developer",
    company: "Self-employed",
    period: "2022 — 2023",
    summary:
      "End-to-end client delivery with the MERN stack — interface, APIs, and database design.",
    bullets: [
      "Engineered responsive, dynamic web applications for independent clients with MongoDB, Express.js, React, and Node.js.",
      "Delivered a commercial book printing shop storefront, a library management system, and an e-commerce clothing site.",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: "driver",
    role: "Backend Developer — Driver Mobile App",
    company: "Academic project",
    period: "2021 — 2022",
    summary:
      "Backend API and data persistence logic for a location-focused roadside assistance mobile application.",
    bullets: [
      "Engineered CRUD services for an app connecting drivers with nearby mechanics, spare parts suppliers, parking, and towing services.",
      "Integrated Google Maps location APIs with Node.js/Express and MongoDB for spatial queries.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "React Native", "Google Maps"],
  },
];

export const EDUCATION = [
  {
    id: "master",
    school: "Yahia Farès University of Médéa",
    degree: "Master's in Computer Science — System Engineering & Web Technologies",
    period: "2023 — 2025",
    detail:
      "Dissertation: a psychological assessment tool built on a four-agent LLM pipeline, co-authored with Said Seghir Akram and supervised by Dr. Rahim Messaoud.",
    link: "/work/saha-mind",
  },
  {
    id: "licence",
    school: "Yahia Farès University of Médéa",
    degree: "Bachelor's Degree (Licence), Computer Systems",
    period: "2023",
    detail:
      "Foundations in algorithms, data structures, relational database systems, operating systems, networking protocols, and computer architecture.",
  },
];

/* ------------------------------------------------------------------ */
/* Projects — deep case studies, selected work, and archive.          */
/* ------------------------------------------------------------------ */

export const FEATURED_PROJECTS = [
  {
    id: "fennec-platform",
    slug: "fennec-booking",
    route: "/work/fennec-booking",
    title: "Fennec Booking",
    subtitle: "Travel commerce platform",
    category: "Production backend · Professional work",
    headline: "Eight travel verticals. One unified backend.",
    status: "In production",
    statusKind: "production",
    period: "2025 — Present",
    role: "Backend Lead Developer",
    description:
      "Unified backend architecture built with Node.js and NestJS: integrating third-party flight and hotel providers, multi-payment gateways, and custom user booking workflows behind one cohesive platform API.",
    lede:
      "Node.js & NestJS backend architecture, multi-payment integrations, third-party travel APIs, and custom user workflows — designed, built, and operated in production.",
    metrics: [
      { value: "8", label: "travel verticals" },
      { value: "10k+", label: "registered users" },
      { value: "1", label: "unified API" },
    ],
    stack: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "REST APIs",
      "Payment Gateways",
      "PostgreSQL",
      "Docker",
    ],
    links: [],
    diagram: "fennec",
    metaTitle: "Fennec Booking — Travel Commerce Backend Case Study",
    metaDescription:
      "How Abdelfetah Safiddine leads the backend of Fennec Booking with Node.js and NestJS: integrating third-party travel providers, multi-payment APIs, and custom booking workflows.",
    ogImage: "/og/fennec-booking.png",
    outcomes: [
      "Unified eight distinct travel verticals behind one standardized backend API architecture.",
      "Integrated multi-payment APIs supporting seamless checkout and digital wallet transactions.",
      "Engineered end-to-end custom user workflows from search and pricing lock to order confirmation.",
      "Built resilient asynchronous task processing for booking fulfillment and automated notifications.",
    ],
    confidentiality:
      "All proprietary schemas, internal endpoints, infrastructure configurations, and commercial agreements are confidential and omitted.",
    caseStudy: [
      {
        id: "overview",
        heading: "Project overview",
        paragraphs: [
          "Fennec Booking is an Algerian travel commerce platform offering services across eight distinct verticals, including flights, hotels, airport transfers, vacation packages, and related travel services. The platform serves customers through modern web and mobile applications.",
          "As Backend Lead Developer, I lead the design and implementation of the core backend architecture using Node.js and NestJS, creating a standardized API that coordinates multiple third-party suppliers, payment gateways, and user workflows.",
        ],
      },
      {
        id: "challenge",
        heading: "The engineering challenge",
        paragraphs: [
          "Travel platforms must integrate disparate third-party suppliers (airlines, hotel wholesalers, transport operators) that each use distinct protocols, quoting formats, and latency characteristics. Connecting these external APIs directly to client applications creates tight coupling and fragile user experiences.",
          "The engineering objective was to design a clean, maintainable backend architecture that normalizes external travel APIs, integrates multi-payment gateways, guarantees price verification on the server, and orchestrates custom user booking workflows reliably.",
        ],
      },
      {
        id: "architecture",
        heading: "High-level system architecture",
        paragraphs: [
          "The platform follows a layered, service-oriented architecture separating client interfaces, core business logic, and external service adapters:",
        ],
        bullets: [
          "Client Tier: Web and mobile client applications interact with the platform through a single, consistent REST API gateway.",
          "Backend API Layer (Node.js & NestJS): Enforces authentication, request validation, rate limiting, and route orchestration.",
          "Core Business Logic & Workflow Engine: Manages user accounts, booking state machines, server-side price validation, and balance tracking.",
          "External Integrations Layer: Standardized adapters for third-party travel providers, multi-payment gateways, and notification services.",
        ],
      },
      {
        id: "integrations",
        heading: "Third-party travel & payment integrations",
        paragraphs: [
          "To insulate the core application from external changes, third-party providers are abstracted behind consistent adapter interfaces:",
        ],
        bullets: [
          "Travel Supplier Adapters: Flight, hotel, and transport supplier APIs are mapped into uniform internal contracts for search, holding inventory, and issuance.",
          "Multi-Payment Gateways: Integration with card payment systems and digital wallets, ensuring reliable transaction validation and checkout processing.",
          "Server-Side Price Validation: Enforces authoritative pricing verification prior to payment initiation, preventing price tampering or stale quote checkouts.",
        ],
      },
      {
        id: "lifecycle",
        heading: "Custom user workflow system design",
        paragraphs: [
          "The user booking experience is orchestrated through a structured, multi-step workflow designed to guarantee transactional consistency:",
        ],
        bullets: [
          "Step 1 (Search & Availability): Aggregated search across relevant travel providers with standardized result formats.",
          "Step 2 (Price Verification & Hold): Server-side validation of selected options and temporary reservation holding.",
          "Step 3 (Payment Processing): Secure handoff to the selected payment gateway with validated transaction metadata.",
          "Step 4 (Order Confirmation): Authoritative payment verification and atomic order status update.",
          "Step 5 (Fulfillment & Notifications): Asynchronous ticket or voucher issuance and automated confirmation notifications.",
        ],
      },
      {
        id: "reliability",
        heading: "Reliability and asynchronous processing",
        paragraphs: [
          "To ensure smooth user interactions during external provider latency, operational tasks are decoupled asynchronously:",
        ],
        bullets: [
          "Background Worker Queues: Offloads slow external issuance tasks and document generation to asynchronous workers.",
          "Automated Retry Handling: Transient network errors with external suppliers are handled with structured retry mechanisms.",
          "Customer Communication: Real-time messaging and status updates keep users informed throughout the booking process.",
        ],
      },
      {
        id: "decisions",
        heading: "Selected engineering decisions",
        paragraphs: [
          "Key architectural decisions implemented across the platform:",
        ],
        bullets: [
          "Modular Service Design with NestJS: Structured controllers, services, and modules to cleanly isolate business logic from provider-specific code.",
          "Unified Contract Normalization: Shields client applications from external third-party API breaking changes and varying formats.",
          "Idempotent Payment Handling: Ensures duplicate payment callbacks or network retries never result in duplicate charges or orders.",
        ],
      },
      {
        id: "outcomes",
        heading: "Verified outcomes",
        paragraphs: [
          "The architectural approach has supported platform growth and reliable customer operations:",
        ],
        bullets: [
          "Unified eight diverse travel categories into one cohesive, maintainable backend architecture.",
          "Supported a production platform serving 10,000+ registered users.",
          "Integrated multi-payment solutions with reliable transaction tracking and zero discrepancies.",
          "Delivered a dependable, responsive user booking workflow across web and mobile clients.",
        ],
      },
      {
        id: "responsibilities",
        heading: "My responsibilities",
        paragraphs: [
          "As Backend Lead Developer, my direct ownership includes:",
        ],
        bullets: [
          "Backend Architecture: Leading the design and development of core services with Node.js and NestJS.",
          "Integration Engineering: Designing normalized contracts for third-party travel providers and multi-payment gateways.",
          "Workflow Design: Architecting multi-step booking lifecycles, pricing validation, and order management.",
          "Reliability & Quality: Ensuring dependable API performance, error handling, and operational continuity.",
        ],
      },
      {
        id: "confidentiality",
        heading: "Confidentiality & NDA boundaries",
        paragraphs: [
          "All proprietary database schemas, private endpoint configurations, internal network topologies, and commercial partner terms are strictly confidential and intentionally omitted from this portfolio in compliance with non-disclosure obligations.",
        ],
        callout:
          "The architecture visualizations and workflow diagrams presented are conceptual representations of industry-standard system design patterns.",
      },
    ],
  },
  {
    id: "saha-mind",
    slug: "saha-mind",
    route: "/work/saha-mind",
    title: "Saha Mind",
    subtitle: "Psychological assessment with LLM agents",
    category: "Applied AI · Master's dissertation",
    headline: "Four specialized agents. One coordinated AI workflow.",
    status: "Research · 2024–2025",
    statusKind: "research",
    period: "2024 — 2025",
    role: "Co-author with Said Seghir Akram · Supervised by Dr. Rahim Messaoud",
    description:
      "My Master's dissertation in Computer Science: an applied AI framework coordinating four specialized LLM agents across a React Native mobile app and a Next.js clinical dashboard, evaluated on 1,000 clinical test queries.",
    lede:
      "Four specialized models, one coordinated clinical workflow, and an empirical evaluation across 1,000 real-world sample test pairs.",
    metrics: [
      { value: "4", label: "specialized agents" },
      { value: "1,000", label: "evaluation queries" },
      { value: "0.811", label: "cosine similarity" },
    ],
    stack: [
      "LLaMA 3.2 (LoRA)",
      "LangChain",
      "FAISS",
      "all-MiniLM-L6-v2",
      "DistilBERT",
      "Quantized Mistral 7B",
      "T5",
      "Python FastAPI",
      "Supabase",
      "React Native",
      "Next.js",
    ],
    links: [
      {
        label: "Mobile client on GitHub",
        url: "https://github.com/S-fetah/Saha_Mind_Mobile",
      },
      {
        label: "Clinician dashboard on GitHub",
        url: "https://github.com/S-fetah/pfe-dashboard",
      },
    ],
    diagram: "saha",
    metaTitle: "Saha Mind — LLM Agent Research Case Study",
    metaDescription:
      "Saha Mind: a Master's dissertation co-authored by Abdelfetah Safiddine using a four-agent LLM pipeline — LoRA, RAG, DistilBERT, and quantized Mistral — evaluated on 1,000 clinical queries with 0.811 cosine similarity.",
    ogImage: "/og/saha-mind.png",
    disclaimer:
      "Research prototype, not a clinical product. Saha Mind was not deployed for patient care and is not a substitute for a licensed therapist.",
    outcomes: [
      "Four specialized agents coordinated across a React Native mobile client and a Next.js dashboard.",
      "Evaluated on 1,000 real-world sample test pairs across three semantic similarity dimensions.",
      "Jarvis + RAG achieved 0.811 cosine similarity and 0.835 on LLM-as-a-judge semantic evaluation.",
      "Strict separation enforced between patient emotional support and formal clinician documentation.",
    ],
    evaluation: {
      caption:
        "Empirical evaluation on 1,000 real-world sample test pairs. Higher is better; the proposed system is highlighted.",
      columns: [
        "Metric",
        "LLaMA 3.2 (Base)",
        "phi-2 + RAG",
        "GPT-2 Large",
        "Jarvis + RAG (Proposed)",
      ],
      rows: [
        {
          label: "Cosine similarity",
          values: ["0.636", "0.700", "0.486", "0.811"],
          maxVal: 0.811,
        },
        {
          label: "LLM-as-a-judge",
          values: ["0.660", "0.721", "0.523", "0.835"],
          maxVal: 0.835,
        },
        {
          label: "WordNet similarity",
          values: ["0.588", "0.699", "0.517", "0.784"],
          maxVal: 0.784,
        },
      ],
    },
    caseStudy: [
      {
        id: "context",
        heading: "Research context & clinical challenge",
        paragraphs: [
          "Master's Degree in Computer Science (System Engineering & Web Technologies, Yahia Farès University of Médéa, 2024–2025), co-authored with Said Seghir Akram and supervised by Dr. Rahim Messaoud. Mental health care systems globally face systemic strain: acute shortages of licensed therapists, documentation burnout, and minimal continuity between clinical consultations.",
          "Our research investigated how a modular, multi-agent large language model architecture can provide continuous, empathic emotional triage for patients while automatically synthesizing draft clinical summaries for licensed psychologists — without replacing human clinical oversight.",
        ],
      },
      {
        id: "architecture",
        heading: "Coordinated 4-agent collaborative architecture",
        paragraphs: [
          "Rather than forcing a single monolithic model to juggle conversational empathy, sentiment tracking, and medical documentation simultaneously, the system divides the psychological workflow across four specialized language models orchestrated through Python FastAPI and LangChain:",
        ],
        bullets: [
          "Prompt Formatting Agent (vennify/t5-base-grammar-correction, <0.2s): Normalizes grammatical errors, strips noisy colloquial artifacts, and injects clinical safety prefix constraints.",
          "Therapeutic Conversational Agent 'Jarvis' (fine-tuned LLaMA 3.2 Instruct + LoRA, <2s): Trained on psycho-counseling datasets and augmented with RAG using 384-dimensional MiniLM embeddings and FAISS vector indexing.",
          "Sentiment Analysis Agent (fine-tuned DistilBERT, <3s): Continuously monitors multi-turn dialogue history to detect emotional valence trajectories, distress spikes, and escalation signals.",
          "Medical Report Generation Agent (quantized Mistral 7B, <12s): Aggregates conversation transcripts, sentiment curves, and standardized questionnaire responses into structured, DSM-aligned draft notes for clinician review.",
        ],
      },
      {
        id: "agent-roles",
        heading: "Agent responsibilities & latency budgets",
        paragraphs: [
          "Dividing tasks across specialized models allows each agent to operate within a designated latency budget, optimizing user experience and computational efficiency:",
        ],
        bullets: [
          "Input Normalization (<0.2s): Lightweight T5 handles text sanitization and safety tagging almost instantaneously.",
          "Conversational Stream (<2s): Jarvis produces conversational responses with minimal latency, maintaining natural conversational flow for the patient.",
          "Sentiment Trajectory (<3s): DistilBERT processes dialogue turns asynchronously in the background, updating real-time distress scoring.",
          "Structured Synthesis (<12s): Mistral 7B synthesizes long-form clinical summaries only when a consultation concludes, avoiding conversational blocking.",
        ],
      },
      {
        id: "finetuning",
        heading: "Fine-tuning approach (PEFT / LoRA)",
        paragraphs: [
          "Deploying massive models for counseling dialogue requires parameter-efficient adaptation to run sustainably. We utilized Low-Rank Adaptation (LoRA) to adapt LLaMA 3.2 Instruct on specialized psycho-counseling datasets.",
          "By freezing base model weights and training low-rank decomposition matrices within attention layers, we achieved deep contextual alignment with therapeutic conversational styles while preventing catastrophic forgetting and minimizing training compute requirements.",
        ],
      },
      {
        id: "rag",
        heading: "Retrieval-Augmented Generation (RAG)",
        paragraphs: [
          "To eliminate hallucinated clinical guidance, Jarvis was coupled with a localized Retrieval-Augmented Generation (RAG) pipeline built on LangChain and FAISS.",
          "Clinical psychology literature and therapeutic guidelines were vectorized using 384-dimensional all-MiniLM-L6-v2 embeddings. At inference time, the agent performs dense semantic retrieval to ground conversational responses in validated counseling frameworks before generating answers.",
        ],
      },
      {
        id: "evaluation",
        heading: "Evaluation methodology",
        paragraphs: [
          "We evaluated the proposed framework against three baseline architectures across 1,000 real-world sample test pairs using three distinct semantic similarity dimensions:",
        ],
        bullets: [
          "Cosine Similarity: Computes dense vector directional alignment between generated responses and professional counseling reference standards.",
          "LLM-as-a-Judge: Employs an independent, larger evaluation model to score contextual depth, empathy, and conversational relevance.",
          "WordNet Similarity: Evaluates lexical-semantic overlap and clinical concept coverage across standardized psychological terminology.",
        ],
      },
      {
        id: "benchmarks",
        heading: "Empirical benchmark results",
        paragraphs: [
          "Across all three evaluation dimensions, the proposed Jarvis + RAG pipeline significantly outperformed the comparative models, demonstrating the power of domain-specific fine-tuning combined with semantic retrieval:",
        ],
      },
      {
        id: "ecosystem",
        heading: "Full-stack client & cloud ecosystem",
        paragraphs: [
          "The research was validated end-to-end through two functional client applications backed by a scalable cloud backend:",
        ],
        bullets: [
          "Patient Mobile Client (React Native, TypeScript): Offers daily mood tracking, self-assessment questionnaires, and conversational support with Jarvis and human clinicians.",
          "Practitioner Dashboard (Next.js, TypeScript): Provides psychologists with patient registries, 7-day emotional trend analysis, regional distribution metrics, and draft report sign-offs.",
          "Backend & GPU Runtime: Python FastAPI on ASGI/Uvicorn, Pyngrok tunnels connecting to Google Colab GPU runtimes, and Supabase for PostgreSQL persistence, real-time sync, and RBAC authentication.",
        ],
      },
      {
        id: "ethics",
        heading: "Ethical boundaries & clinical safeguards",
        paragraphs: [
          "Psychological AI systems demand rigorous ethical constraints to protect patient well-being:",
        ],
        bullets: [
          "Assistive Tooling Boundary: Saha Mind is explicitly documented and engineered as an assistive clinical triage and documentation tool, never an autonomous diagnostic authority.",
          "Information Separation: Patient-facing summaries intentionally omit formal psychiatric diagnostic codes to prevent self-misinterpretation, while comprehensive DSM-aligned summaries are restricted to licensed practitioners.",
          "Emergency Escalation: Detection of acute distress or self-harm triggers automated referral notices and emergency hotline disclosures.",
        ],
        callout:
          "Research prototype: Saha Mind was developed as an academic dissertation project. It was not validated for autonomous clinical use, not deployed for unsupervised patient care, and is not a substitute for licensed psychiatric care.",
      },
    ],
  },
];

/* Selected engineering projects — replacing generic screenshots with technical schematics */
export const SELECTED_PROJECTS = [
  {
    id: "medi-care",
    title: "Medi-Care",
    category: "Healthcare API · Role-Based Architecture",
    status: "Completed",
    statusKind: "default",
    description:
      "Role-based REST API for healthcare services. Features separate workflows for patients, doctors, and administrators, doctor onboarding with certificate verification, appointment slot locking, and atomic Firestore transactions.",
    diagramType: "medicare",
    links: [{ label: "GitHub repository", url: "https://github.com/S-fetah/medi-care" }],
    tags: ["Fastify", "Firebase Auth", "Firestore", "Cloudinary", "REST / OpenAPI"],
    meta: "REST API · Documented with Postman",
    highlights: [
      "3-tier role-based access control (Patient, Doctor, Administrator)",
      "Doctor onboarding workflow with medical certificate verification",
      "Atomic slot reservations preventing double-booking in Firestore",
    ],
  },
  {
    id: "makseb",
    title: "Makseb",
    category: "Travel-Agency SaaS · Multi-Tenant Backend",
    status: "In development",
    statusKind: "development",
    description:
      "Multi-tenant backend platform for Algerian travel-agency websites. Supports automated agency onboarding, customizable template sections, isolated tenant schemas, and agency staff permissions.",
    diagramType: "makseb",
    links: [],
    tags: ["NestJS", "Prisma", "PostgreSQL", "Multi-Tenancy", "SaaS"],
    meta: "Multi-Tenant Backend · NestJS + Prisma",
    highlights: [
      "Tenant isolation architecture via Prisma middleware and PostgreSQL schemas",
      "Dynamic subdomain routing resolving requests to agency tenant instances",
      "Modular schema for agency branding, markup rules, and vertical offerings",
    ],
  },
  {
    id: "fmd-store",
    title: "FMD Store",
    category: "E-Commerce · Production Logistics",
    status: "Live",
    statusKind: "production",
    description:
      "High-conversion cash-on-delivery (COD) e-commerce storefront for the Algerian market, localized in Algerian Darija: curated product bundles, WhatsApp order routing, and a frictionless checkout funnel backed by an 80-point pickup network.",
    diagramType: "fmd",
    links: [{ label: "Visit storefront", url: "https://fmd-store.vercel.app/" }],
    tags: ["E-Commerce", "Darija UX", "COD Checkout", "Logistics Routing", "Vercel"],
    meta: "Production Storefront · 80 Pickup Points",
    highlights: [
      "Zero-friction COD checkout flow designed for high conversion in Algerian Darija",
      "Logistics integration routing orders across an 80-hub regional pickup network",
      "Lightweight edge-deployed architecture with sub-100ms initial page paint",
    ],
  },
];

/* Compact archive — every entry gets a structured editorial row */
export const ADDITIONAL_PROJECTS = [
  {
    id: "dz-autoimport",
    title: "DZ-AutoImport",
    category: "Automotive showroom",
    status: "Live prototype",
    statusKind: "prototype",
    description:
      "A trilingual automotive showroom for the Algerian market: vehicle presentations, brand and model browsing, 360° media, WhatsApp inquiries, and an inventory admin interface. Live as a prototype with demonstration data.",
    links: [{ label: "Visit prototype", url: "https://dz-autoimport.vercel.app" }],
    tags: ["Product design", "Automotive", "Lead generation", "Admin CMS"],
  },
  {
    id: "travel-leads",
    title: "Travel-Agency Lead Discovery",
    category: "Internal tool",
    status: "Prototype",
    statusKind: "prototype",
    description:
      "Internal tooling for finding travel-agency prospects: collects travel-related content by country into a structured dataset as groundwork for filtering, deduplication, and Excel-exported outreach lists.",
    links: [],
    tags: ["Python", "Apify", "Data collection", "Excel"],
  },
  {
    id: "printing-workshop",
    title: "Book Printing Shop",
    category: "Client website",
    status: "Completed",
    statusKind: "default",
    description:
      "End-to-end MERN website for a commercial book printing shop — storefront UI, print specification calculators, backend APIs, and database design delivered for an independent client.",
    links: [],
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: "library-site",
    title: "Library Management",
    category: "Client website",
    status: "Completed",
    statusKind: "default",
    description:
      "Full-stack library management website covering catalog indexing, loan checkouts, member profiles, backend APIs, and database design for an independent client.",
    links: [],
    tags: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: "driver-app",
    title: "Driver Mobile App",
    category: "Academic project",
    status: "Completed",
    statusKind: "default",
    description:
      "Backend and server/client CRUD logic for a mobile app helping drivers locate mechanics, spare parts, parking, and towing services with Google Maps spatial integration.",
    links: [],
    tags: ["Node.js", "Express.js", "MongoDB", "React Native"],
  },
  {
    id: "offline-maps",
    title: "Algerian Offline Maps",
    category: "Academic project",
    status: "Completed",
    statusKind: "default",
    description:
      "JavaScript mapping application for Algeria with location discovery and offline-oriented POI access to hotels and parking.",
    links: [],
    tags: ["JavaScript", "Mapping", "Offline-first"],
  },
];

export const CASE_STUDY_ROUTES = FEATURED_PROJECTS.reduce((routes, project) => {
  routes[project.route] = project;
  return routes;
}, {});

export const PROJECT_IMAGE_KEYS = ["profile"];
