export interface ProjectItem {
  id: string;
  num: string;
  category: 'Agentic AI' | 'Full-Stack' | 'Systems & ML';
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  codeUrl: string;
  mockupHeader: string;
  mockupRows: { label: string; tag: string }[];
  study: {
    challenge: string;
    contribution: string;
    architecture: string;
    scope: string;
  };
}

export interface CapabilityItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  provenIn: string;
  filterTarget: 'All work' | 'Agentic AI' | 'Full-Stack' | 'Systems & ML';
}

export interface OpenSourceItem {
  badge: string;
  title: string;
  summary: string;
  description: string;
  links: { label: string; url: string }[];
  codeLines: { text: string; type?: 'removed' | 'added' }[];
  caption: string;
}

export interface CredentialItem {
  id: string;
  category: 'Certifications' | 'Leadership' | 'Open Source';
  title: string;
  issuer: string;
  date: string;
  isPodium?: boolean;
  badgeText?: string;
  image?: string;
  detail: string;
  link?: string;
}

export const CHAPTERS = [
  { id: 'home', index: '01', label: 'Introduction' },
  { id: 'story', index: '02', label: 'Approach' },
  { id: 'projects', index: '03', label: 'Selected work' },
  { id: 'about', index: '04', label: 'About' },
  { id: 'skills', index: '05', label: 'Capabilities' },
  { id: 'open-source', index: '06', label: 'Experience & OSS' },
  { id: 'certificates', index: '07', label: 'Credentials' },
  { id: 'contact', index: '08', label: 'Let’s talk' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'genesis-ai',
    num: '01',
    category: 'Agentic AI',
    title: 'Genesis AI',
    tagline: 'Autonomous Multi-Agent Research Organization',
    description:
      'An autonomous multi-agent AI platform that converts startup ideas into comprehensive R&D reports and investor pitch decks through orchestrated agent debate workflows.',
    stack: ['Python', 'FastAPI', 'Next.js', 'Gemini', 'Docker'],
    codeUrl: 'https://github.com/Youngmaster0304',
    mockupHeader: 'genesis-orchestrator · active_run_04',
    mockupRows: [
      { label: 'Market & Competitor Agent', tag: 'parallel · 1.2s' },
      { label: 'Technical Feasibility Debate', tag: 'converged' },
      { label: 'Investor Pitch & R&D Synthesis', tag: 'streaming' },
    ],
    study: {
      challenge:
        'Single-prompt LLM pipelines hallucinate market data and produce shallow startup analyses without structured cross-examination.',
      contribution:
        'Designed the multi-agent orchestration and debate protocol, built parallel execution queues, and shipped real-time streaming FastAPI + Next.js interfaces.',
      architecture:
        'Containerized FastAPI backend with Gemini reasoning agents executing in parallel DAG stages, streaming structured artifacts to a Next.js frontend via SSE.',
      scope:
        'End-to-end autonomous research product featured on résumé, engineered for production-ready API throughput.',
    },
  },
  {
    id: 'agentwatch',
    num: '02',
    category: 'Agentic AI',
    title: 'AgentWatch',
    tagline: 'Real-time reasoning auditor & observability',
    description:
      'Real-time reasoning auditor and observability platform for AI agents that catches silent failures in reasoning chains before they execute in production.',
    stack: ['TypeScript', 'Next.js', 'Agentic AI', 'Observability', 'Vercel'],
    liveUrl: 'https://agent-watch-mu.vercel.app/',
    codeUrl: 'https://github.com/Youngmaster0304/AgentWatch',
    mockupHeader: 'agentwatch.dev · trace_audit',
    mockupRows: [
      { label: 'Step 03: Tool Call Verification', tag: 'PASS' },
      { label: 'Step 04: Hallucination Guardrail', tag: 'INTERCEPTED' },
    ],
    study: {
      challenge:
        'Autonomous agents fail silently mid-chain—emitting plausible-looking tool arguments that corrupt downstream state.',
      contribution:
        'Built the real-time trace ingestion UI, reasoning-chain diff inspector, and pre-execution guardrail rules.',
      architecture:
        'TypeScript + Next.js observability console deployed on Vercel with structured trace spans and policy assertions.',
      scope:
        'Open-source developer tool for auditing multi-step LLM and agent workflows.',
    },
  },
  {
    id: 'nirvaan-rail',
    num: '03',
    category: 'Systems & ML',
    title: 'Nirvaan-rail',
    tagline: 'AI Automatic Block Planning for Indian Railways',
    description:
      'SIH 2026 Problem #26027 system combining LightGBM, SHAP explainability, and OR-Tools CP-SAT constraint solving with an operations-console React frontend.',
    stack: ['Python', 'FastAPI', 'LightGBM', 'SHAP', 'OR-Tools', 'React'],
    liveUrl: 'https://a-abps-console.vercel.app',
    codeUrl: 'https://github.com/Youngmaster0304/Nirvaan-rail',
    mockupHeader: 'abps-console · block_scheduler',
    mockupRows: [
      { label: 'CP-SAT Conflict Solver', tag: 'optimal' },
      { label: 'SHAP Delay Attribution', tag: 'explained' },
    ],
    study: {
      challenge:
        'Scheduling railway maintenance blocks across high-density corridors requires balancing predictive delay risk with strict operational constraints.',
      contribution:
        'Engineered the FastAPI optimization service integrating LightGBM delay forecasting, SHAP explainability, and Google OR-Tools CP-SAT.',
      architecture:
        'Python FastAPI ML/OR microservice paired with a React + TypeScript operations console featuring block Gantt charts and an AI assistant.',
      scope:
        'Smart India Hackathon 2026 (Ministry of Railways #26027) full-stack prototype.',
    },
  },
  {
    id: 'saralvani',
    num: '04',
    category: 'Agentic AI',
    title: 'SaralVani',
    tagline: 'Real-time Indian language speech-to-text accessibility',
    description:
      'Accessibility platform providing real-time speech-to-text captions for hearing-impaired users, optimized for Indian languages.',
    stack: ['Python', 'Whisper', 'BERT', 'WebRTC', 'FastAPI'],
    codeUrl: 'https://github.com/Youngmaster0304',
    mockupHeader: 'saralvani · webrtc_stream',
    mockupRows: [
      { label: 'Whisper ASR Indian Phonetics', tag: 'live' },
      { label: 'BERT Context Punctuation', tag: 'low-latency' },
    ],
    study: {
      challenge:
        'Standard ASR models struggle with regional accents and code-switching across Indian languages in live conversations.',
      contribution:
        'Optimized Whisper inference pipelines with BERT post-processing and low-latency WebRTC audio streaming.',
      architecture:
        'WebRTC media transport feeding chunked audio into Whisper + BERT refinement workers for instant browser captions.',
      scope:
        'Assistive AI accessibility platform built for real-time multilingual communication.',
    },
  },
  {
    id: 'samanvay',
    num: '05',
    category: 'Full-Stack',
    title: 'Samanvay',
    tagline: 'Harmonization workbench for urban land records',
    description:
      'Multi-source urban land record harmonization workbench built for SIH 2026 problem statement 26013.',
    stack: ['JavaScript', 'React', 'Node.js', 'REST APIs', 'Vercel'],
    liveUrl: 'https://web-nu-beryl-88.vercel.app',
    codeUrl: 'https://github.com/Youngmaster0304/samanvay',
    mockupHeader: 'samanvay · record_reconciler',
    mockupRows: [
      { label: 'Parcel Schema Harmonizer', tag: 'synced' },
      { label: 'Discrepancy Audit Log', tag: 'verified' },
    ],
    study: {
      challenge:
        'Urban land registries span fragmented municipal schemas, making cross-department verification slow and error-prone.',
      contribution:
        'Built the interactive reconciliation workbench and schema-mapping views.',
      architecture:
        'React single-page workbench deployed on Vercel with normalized parcel comparison workflows.',
      scope:
        'SIH 2026 Problem Statement #26013 civic-tech prototype.',
    },
  },
  {
    id: 'udhaar',
    num: '06',
    category: 'Agentic AI',
    title: 'Udhaar',
    tagline: 'Voice-first credit ledger for Indian shopkeepers',
    description:
      'Voice-first credit ledger enabling local Indian merchants to record, query, and settle customer khata entries naturally by voice.',
    stack: ['Python', 'LLMs', 'Speech AI', 'FastAPI'],
    codeUrl: 'https://github.com/Youngmaster0304/udhaar1',
    mockupHeader: 'udhaar · voice_ledger',
    mockupRows: [
      { label: 'Voice Intent Extraction', tag: 'parsed' },
      { label: 'Khata Balance Update', tag: 'committed' },
    ],
    study: {
      challenge:
        'Traditional bookkeeping apps require tedious manual typing that disrupts busy kirana store counters.',
      contribution:
        'Implemented the Python voice-to-structured-ledger extraction pipeline.',
      architecture:
        'Speech recognition + LLM entity extraction backend storing structured credit/debit transactions.',
      scope:
        'Voice-first fintech utility for small Indian businesses.',
    },
  },
  {
    id: 'billwright',
    num: '07',
    category: 'Full-Stack',
    title: 'Billwright',
    tagline: 'Automated billing & invoice workflow',
    description:
      'Modern TypeScript billing and invoice generation web application built for fast client and line-item management.',
    stack: ['TypeScript', 'Next.js', 'React', 'Vercel'],
    liveUrl: 'https://billwright-xi.vercel.app',
    codeUrl: 'https://github.com/Youngmaster0304/Billwright',
    mockupHeader: 'billwright · invoice_engine',
    mockupRows: [
      { label: 'Line-Item Tax Calculator', tag: 'ready' },
      { label: 'PDF Export Pipeline', tag: 'instant' },
    ],
    study: {
      challenge:
        'Freelancers and small teams need zero-friction invoicing without bloated accounting suites.',
      contribution:
        'Architected the TypeScript UI, state management, and Vercel deployment.',
      architecture:
        'Next.js & TypeScript web application hosted on Vercel.',
      scope:
        'Production web utility for automated billing.',
    },
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Interfaces',
    subtitle: 'AI-Powered Frontend & User Experience',
    description:
      'Building responsive, accessible React and Next.js interfaces that make complex multi-agent and ML workflows intuitive.',
    skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'WebRTC', 'Tailwind CSS'],
    provenIn: 'FlyRank AI, AgentWatch, Billwright',
    filterTarget: 'Full-Stack',
  },
  {
    index: '02',
    title: 'Systems',
    subtitle: 'APIs, Backends & Data Engines',
    description:
      'Designing production-ready FastAPI and Node.js services, relational schemas, and real-time streaming pipelines.',
    skills: ['FastAPI', 'Python', 'Node.js', 'PostgreSQL', 'SQL', 'REST APIs', 'C++'],
    provenIn: 'Genesis AI, Nirvaan-rail, DecodeLabs',
    filterTarget: 'Systems & ML',
  },
  {
    index: '03',
    title: 'Intelligence',
    subtitle: 'Agentic AI, LLMs & Quant Research',
    description:
      'Engineering multi-agent debate systems, RAG pipelines, speech models, and statistical alpha signals.',
    skills: [
      'Agentic AI',
      'Multi-Agent Systems',
      'LangChain',
      'PyTorch',
      'TensorFlow',
      'Hugging Face',
      'RAG',
      'Prompt Engineering',
    ],
    provenIn: 'WorldQuant BRAIN, Genesis AI, SaralVani',
    filterTarget: 'Agentic AI',
  },
  {
    index: '04',
    title: 'Delivery',
    subtitle: 'Cloud, Containers & Open Source',
    description:
      'Shipping containerized services, reproducible environments, and collaborative open-source contributions.',
    skills: ['Docker', 'Git', 'GitHub', 'Linux', 'Google Cloud Platform', 'Vercel'],
    provenIn: 'GSSoC ’26, SSoC ’26, Genesis AI',
    filterTarget: 'All work',
  },
];

export const OPEN_SOURCE_AND_EXPERIENCE: OpenSourceItem[] = [
  {
    badge: 'July 2026 – Present · Research Consultant',
    title: 'WorldQuant BRAIN',
    summary: 'Quantitative research & statistical alpha signal development.',
    description:
      'Conduct quantitative research and develop alpha signals using statistical and machine learning techniques. Design, evaluate, and optimize predictive models through systematic backtesting and factor analysis with the global research community.',
    links: [{ label: 'GitHub Profile', url: 'https://github.com/Youngmaster0304' }],
    codeLines: [
      { text: 'def evaluate_alpha(factor_matrix, returns):' },
      { text: '-   raw_signal = factor_matrix.rank()', type: 'removed' },
      { text: '+   neutralized = group_neutralize(factor_matrix, sector)', type: 'added' },
      { text: '+   return backtest_sharpe(neutralized, returns, decay=5)', type: 'added' },
    ],
    caption: 'Systematic factor neutralization and decay-weighted backtesting workflow.',
  },
  {
    badge: 'July 2026 – Present · Frontend AI Engineering Intern',
    title: 'FlyRank AI',
    summary: 'AI-powered React interfaces and intelligent product workflows.',
    description:
      'Developed AI-powered frontend features using React and modern JavaScript frameworks. Collaborated with engineering teams to build responsive, scalable user interfaces and integrated AI-driven workflows to elevate performance.',
    links: [{ label: 'View Portfolio Work', url: '#projects' }],
    codeLines: [
      { text: 'const { stream, status } = useAgentWorkflow({' },
      { text: '-   pollingInterval: 2000,', type: 'removed' },
      { text: '+   transport: "sse-stream",', type: 'added' },
      { text: '+   optimisticRender: true,', type: 'added' },
      { text: '});' },
    ],
    caption: 'Streaming AI workflow integration for responsive frontend state.',
  },
  {
    badge: 'Jun 2026 – July 2026 · Artificial Intelligence Intern',
    title: 'DecodeLabs',
    summary: 'LLM applications, backend APIs, and end-to-end AI automation.',
    description:
      'Built AI-based applications using Large Language Models and modern ML frameworks. Assisted in designing backend APIs, prompt engineering, model integration, and end-to-end AI solution development.',
    links: [{ label: 'Explore AgentWatch', url: 'https://github.com/Youngmaster0304/AgentWatch' }],
    codeLines: [
      { text: '@router.post("/v1/automate")' },
      { text: 'async def run_pipeline(payload: TaskInput):' },
      { text: '+   context = await retriever.fetch_top_k(payload.query)', type: 'added' },
      { text: '+   return await llm_orchestrator.execute(context)', type: 'added' },
    ],
    caption: 'RAG-backed FastAPI automation endpoint.',
  },
  {
    badge: 'May 2026 – Present · Open Source Contributor',
    title: 'GirlScript Summer of Code & Social Summer of Code 2026',
    summary: 'Active open-source contributor across AI and full-stack repositories.',
    description:
      'Contributing production pull requests, bug fixes, and feature implementations across community-driven open-source projects in GSSoC 2026 and SSoC 2026.',
    links: [{ label: 'GitHub (@Youngmaster0304)', url: 'https://github.com/Youngmaster0304' }],
    codeLines: [
      { text: 'git checkout -b feat/multi-agent-trace-export' },
      { text: '+ 48+ public repositories & active OSS PRs', type: 'added' },
    ],
    caption: 'Open-source collaboration across TypeScript and Python ecosystems.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'jpmorgan-forage',
    category: 'Certifications',
    title: 'Investment Banking Job Simulation',
    issuer: 'J.P. Morgan (via Forage)',
    date: 'January 15, 2026',
    isPodium: true,
    badgeText: 'Certified',
    image: '/certificates/jpmorgan-forage.jpg',
    detail:
      'Completed practical tasks in identifying M&A targets, target information and auction process, financial analysis, and providing an investment recommendation. Verification Code: KCQ6M6yav54sCSHwx.',
  },
  {
    id: 'worldquant-brain',
    category: 'Certifications',
    title: 'Research Consultant — Quantitative Alpha',
    issuer: 'WorldQuant BRAIN',
    date: 'July 2026 – Present',
    isPodium: true,
    badgeText: 'Research',
    detail:
      'Developing statistical and ML alpha signals, conducting systematic backtesting, and collaborating with the global WorldQuant BRAIN quantitative research community.',
  },
  {
    id: 'aspire-leaders',
    category: 'Leadership',
    title: 'Aspire Leaders Programme — 2026 Cohort Alumni',
    issuer: 'Aspire Institute',
    date: '2026 Cohort',
    isPodium: true,
    badgeText: 'Selected',
    detail:
      'Selected for the global Aspire Leaders Programme 2026 cohort focusing on leadership, communication, and community impact.',
  },
  {
    id: 'synapse-iiit',
    category: 'Leadership',
    title: 'Social Media & Content Head — Synapse Club',
    issuer: 'IIIT Manipur',
    date: 'Mar 2026 – Present',
    detail:
      'Lead branding, content strategy, and digital outreach for IIIT Manipur’s AI/ML community; organize technical events, workshops, and promotional campaigns.',
  },
  {
    id: 'catalyst-iitm',
    category: 'Leadership',
    title: 'Secretary — Catalyst Club',
    issuer: 'IIT Madras',
    date: '2025 – 2026',
    detail:
      'Coordinated entrepreneurship and innovation initiatives while managing club operations at IIT Madras.',
  },
  {
    id: 'gssoc-ssoc-2026',
    category: 'Open Source',
    title: 'Contributor — GSSoC 2026 & SSoC 2026',
    issuer: 'GirlScript & Social Summer of Code',
    date: 'May 2026 – Present',
    detail:
      'Open-source contributor building features and resolving issues across AI and full-stack repositories.',
    link: 'https://github.com/Youngmaster0304',
  },
  {
    id: 'gdg-iiitm',
    category: 'Leadership',
    title: 'Member — GDG On Campus, Developers Club & Coding Club',
    issuer: 'IIIT Manipur',
    date: '2025 – Present',
    detail:
      'Active developer community member participating in hackathons, peer workshops, and collaborative software engineering.',
  },
];
