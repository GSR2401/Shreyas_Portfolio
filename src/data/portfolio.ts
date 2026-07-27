/**
 * Canonical content/data module for the portfolio site.
 *
 * All copy here is sourced verbatim from `Shreyas Reddy Gaddampally - Portfolio.dc.html`
 * (the single-file HTML prototype), which is the visual and copy source of truth per
 * the project build instructions. Where prd.md paraphrased or shortened something and
 * the HTML had fuller wording, the HTML wording was used.
 *
 * No resume content. No fabricated metrics, dates, or testimonials.
 */

// ---------------------------------------------------------------------------
// Interfaces
// ---------------------------------------------------------------------------

export interface Project {
  number: string;
  title: string;
  type: string;
  problem: string;
  implementation: string;
  result: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  visualType: 'pbft' | 'analytics' | 'multimodal' | 'automation' | 'rag';
}

/** Lighter-weight project shape for the 3 "More Projects" entries. */
export interface AdditionalProject {
  number: string;
  title: string;
  problem: string;
  implementation: string;
  result: string;
  tags: string[];
  githubUrl: string;
  diagram: 'paxos2pc' | 'pbft-ring' | 'raft-kv';
}

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  location: string;
  dates: string;
  /** Extra context lines: supervisor names, employment-status notes, etc. */
  meta?: string[];
  bullets: string[];
  tags: string[];
  defaultOpen: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  tags: string[];
}

export interface Degree {
  degree: string;
  school: string;
  location: string;
  dates: string;
  coursework: string[];
  roles: string[];
}

export interface Publication {
  title: string;
  venue: string;
  date: string;
  url: string;
}

export interface WritingArticle {
  title: string;
  url: string;
  topics: string[];
}

/** A single attributed number shown in the hero and elsewhere. */
export interface Metric {
  value: string;
  label: string;
  /** Which employer/project the metric came from — every metric must be attributed. */
  context: string;
}

export interface Profile {
  name: string;
  nameLines: string[];
  eyebrow: string;
  tagline: string;
  description: string;
  statusBadge: string;
  location: string;
  heroMetrics: Metric[];
  aboutParagraphs: string[];
  contactIntro: string;
}

export interface Socials {
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl: string;
  githubLabel: string;
}

// ---------------------------------------------------------------------------
// Profile / socials
// ---------------------------------------------------------------------------

export const profile: Profile = {
  name: 'Shreyas Reddy Gaddampally',
  nameLines: ['Shreyas', 'Reddy', 'Gaddampally'],
  eyebrow: 'Software Engineer · AI Infrastructure · Distributed Systems',
  tagline: 'Building reliable AI and distributed systems',
  description:
    'Software engineer and recent Master of Science in Computer Science graduate focused on reliable AI, backend, and distributed systems. I design data-intensive services, production retrieval systems, cloud infrastructure, and fault-tolerant distributed software.',
  statusBadge:
    'AI infrastructure, LLM inference serving, agent memory, distributed storage, and reliable distributed systems',
  location: 'Sunnyvale, California / United States',
  heroMetrics: [
    { value: '60%', label: 'Retrieval cost reduction', context: 'EchoStar' },
    { value: '3×', label: 'Analytics throughput', context: 'PoliTech Labs' },
    { value: '99.9%', label: 'Observed uptime', context: 'EchoStar' },
  ],
  aboutParagraphs: [
    'I am a software engineer and recent Master of Science in Computer Science graduate focused on building reliable AI, backend, and distributed systems. I work across the full lifecycle of data-intensive software: designing APIs and distributed services, improving performance, deploying cloud infrastructure, and measuring reliability through production observability.',
    'My work spans production retrieval systems and AI infrastructure, event-driven backend services, and consensus-based distributed systems. I care about the parts that decide whether software holds up in production: latency budgets, failure modes, recovery paths, and the telemetry that makes all three visible.',
    'I am currently a Visiting Scholar in academic research, evaluating retrieval-augmented generation approaches for spatial and geographic data.',
  ],
  contactIntro:
    'I am interested in software engineering, AI infrastructure, LLM inference and serving, agent memory, distributed storage, backend systems, and research-oriented engineering opportunities.',
};

export const socials: Socials = {
  email: 'shreyasreddy.gaddampally@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shreyasreddy-gaddampally',
  linkedinLabel: 'shreyasreddy-gaddampally',
  githubUrl: 'https://github.com/GSR2401',
  githubLabel: 'GSR2401',
};

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export const experience: ExperienceEntry[] = [
  {
    id: '01',
    role: 'Visiting Scholar',
    org: 'Stony Brook University — Department of Computer Science',
    location: 'Stony Brook, New York',
    dates: 'July 2026 – Present',
    meta: [
      'Full-time research, non-salaried visiting position',
      'Supervisor: Professor Fusheng Wang',
    ],
    bullets: [
      'Run experiments evaluating retrieval-augmented generation approaches on spatial and geographic data.',
      'Analyze experimental results and compare retrieval strategies for geographic information retrieval use cases.',
    ],
    tags: ['RAG', 'Geographic Data', 'Spatial Retrieval', 'Experimentation', 'Retrieval Evaluation'],
    defaultOpen: true,
  },
  {
    id: '02',
    role: 'Software Engineer Intern',
    org: 'EchoStar Corporation — Boost Mobile 5G',
    location: 'Littleton, Colorado, United States',
    dates: 'May 2025 – August 2025',
    bullets: [
      'Cut RAG retrieval cost by 60%, representing approximately $15,000 in annualized savings, while maintaining 750 ms p95 latency by re-architecting a backend retrieval layer and migrating more than 500,000 embeddings to Amazon S3 Vectors with Amazon Bedrock.',
      'Shipped production full-stack tooling in Python, TypeScript, Go, and React, delivering self-service access to more than 20,000 reports and reducing operational overhead by over 70% through Docker and CI-based deployments.',
      'Implemented service telemetry and observability supporting 99.9% uptime using CloudWatch metrics, structured logging, alerting, and operational dashboards across AWS EC2 and Lambda.',
    ],
    tags: [
      'Python',
      'Go',
      'TypeScript',
      'React',
      'Amazon Bedrock',
      'Amazon S3 Vectors',
      'AWS Lambda',
      'EC2',
      'CloudWatch',
      'Docker',
      'CI/CD',
    ],
    defaultOpen: false,
  },
  {
    id: '03',
    role: 'Graduate Research Assistant — PoliTech Labs',
    org: 'Stony Brook University',
    location: 'Stony Brook, New York',
    dates: 'August 2024 – May 2026',
    bullets: [
      'Improved REST API query performance by 40% across more than 100,000 records by designing Spring Boot services with optimized PostgreSQL indexing, caching, and transactional consistency.',
      'Built a distributed analytics platform in Java, Spring Boot, and PostgreSQL, achieving 3× throughput across more than 20,000 records on high-performance computing clusters.',
      'Built Grafana dashboards for latency, throughput, errors, and p50, p90, and p99 performance, and automated regression testing and CI/CD gates with GitHub Actions.',
    ],
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Grafana', 'GitHub Actions', 'HPC', 'Distributed Analytics'],
    defaultOpen: false,
  },
  {
    id: '04',
    role: 'Software Engineer',
    org: 'Marvel Geospatial Solutions',
    location: 'Hyderabad, India',
    dates: 'June 2023 – June 2024',
    bullets: [
      'Architected event-driven backend services and ETL pipelines in Java, Kafka, PostgreSQL, and AWS, then scaled throughput from 1K to 16K events per second by migrating workloads to horizontally scaled services on Docker and Kubernetes.',
      'Cut API p95 latency from 1.4 seconds to 280 milliseconds by profiling slow request paths, tuning PostgreSQL queries and indexes, adding Redis caching, and optimizing frequently accessed data flows.',
      'Improved production reliability through idempotent processing, retries, dead-letter queues, health checks, and automated recovery; implemented Grafana monitoring and alerting that cut recurring failures by 70% and maintained 99.95% availability.',
      'Owned customer-facing backend services across implementation, testing, CI/CD, Kubernetes deployment, monitoring, and incident response; partnered with engineers and product managers to evaluate architectural trade-offs and prioritize system improvements.',
    ],
    tags: [
      'Java',
      'Kafka',
      'PostgreSQL',
      'AWS',
      'Docker',
      'Kubernetes',
      'Redis',
      'ETL',
      'Event-Driven Architecture',
      'Grafana',
      'CI/CD',
    ],
    defaultOpen: false,
  },
];

// ---------------------------------------------------------------------------
// Featured projects
// ---------------------------------------------------------------------------

export const featuredProjects: Project[] = [
  {
    number: '01',
    title: 'ShardVault',
    type: 'Distributed Systems',
    problem:
      'Distributed financial systems must execute transactions consistently across multiple data shards while remaining correct when replicas fail or behave maliciously.',
    implementation:
      'Built a sharded banking system in Go using PBFT for Byzantine-fault-tolerant consensus, Two-Phase Commit for cross-shard atomicity, write-ahead logging for recovery, and cryptographic signatures for transaction authentication.',
    result:
      'Supported atomic intra-shard and cross-shard transactions with ordered execution, retries, rollback, persistent state, and Byzantine fault tolerance within each replica cluster.',
    tags: ['Go', 'PBFT', 'Two-Phase Commit', 'Distributed Systems', 'Sharding', 'RPC', 'SQLite', 'WAL', 'RSA', 'Threshold Signatures'],
    githubUrl: 'https://github.com/GSR2401/ShardVault---Byzantine-Fault-Tolerant-Distributed-Banking',
    visualType: 'pbft',
  },
  {
    number: '02',
    title: 'TrafficLens',
    type: 'Interactive Analytics',
    problem:
      'Large traffic-accident datasets are difficult to explore because patterns span geography, time, weather, visibility, severity, and other interacting dimensions.',
    implementation:
      'Built an interactive traffic-analysis platform with a Flask and Pandas REST API and a React frontend containing coordinated maps, time-series views, sunburst charts, parallel coordinates, radial summaries, and multidimensional filters.',
    result:
      'Enabled users to filter accident data by geography, time, weather, visibility, and numeric ranges while reflecting selections across coordinated visualizations and aggregated summaries.',
    tags: ['React', 'JavaScript', 'Python', 'Flask', 'Pandas', 'REST APIs', 'Data Visualization', 'Flask-Caching', 'Interactive Analytics'],
    githubUrl: 'https://github.com/GSR2401/Traffic-Lens',
    demoUrl: 'https://youtu.be/sLerU2EOjVk',
    visualType: 'analytics',
  },
  {
    number: '03',
    title: 'PrivateRecall',
    type: 'Local Multimodal AI',
    problem:
      'Personal memory applications often require users to upload sensitive screenshots, recordings, and notes to external cloud services.',
    implementation:
      'Built a privacy-first multimodal second brain that captions screenshots with BLIP, transcribes voice notes with Whisper, creates embeddings with SentenceTransformers, and stores them locally using FAISS and SQLite for natural-language retrieval.',
    result:
      'Enabled users to privately ingest, search, and summarize visual and audio memories entirely on-device, with a Streamlit interface for recall and weekly reflections and optional local summaries through Ollama.',
    tags: ['Python', 'BLIP', 'Whisper', 'SentenceTransformers', 'FAISS', 'SQLite', 'Streamlit', 'Ollama', 'Multimodal AI', 'Vector Search'],
    githubUrl: 'https://github.com/GSR2401/PrivateRecall',
    visualType: 'multimodal',
  },
  {
    number: '04',
    title: 'JobHunt AI',
    type: 'Automation',
    problem:
      'Job seekers repeatedly search across roles and locations, remove duplicate listings, and manually transfer new opportunities into application trackers.',
    implementation:
      'Built an automated LinkedIn job-discovery system that searches five role categories across 17 U.S. cities, deduplicates listings, writes new opportunities to Google Sheets, and executes every four hours through GitHub Actions without requiring a LinkedIn login.',
    result:
      'Automated 85 configured role-and-location searches per run and created a centralized application tracker; the repository documents an example run that processed 312 listings in approximately 342 seconds.',
    tags: ['Python', 'Playwright', 'Google Sheets API', 'GitHub Actions', 'YAML', 'Web Automation', 'Data Deduplication'],
    githubUrl: 'https://github.com/GSR2401/linkedin-job-bot',
    visualType: 'automation',
  },
  {
    number: '05',
    title: 'WebWeaveAI',
    type: 'Retrieval-Augmented Generation',
    problem:
      'Information distributed across websites is difficult to search conversationally without manually copying and organizing the content.',
    implementation:
      'Built a retrieval-augmented generation system that crawls webpages into Markdown, parses and indexes the content in ChromaDB, and answers natural-language questions using OpenAI models or a local Ollama model.',
    result:
      'Delivered an end-to-end URL-to-answer pipeline supporting web crawling, persistent vector indexing, semantic retrieval, and conversational question answering with cloud-hosted or local models.',
    tags: ['Python', 'RAG', 'Crawl4AI', 'Playwright', 'LlamaIndex', 'ChromaDB', 'Hugging Face Embeddings', 'OpenAI', 'Ollama'],
    githubUrl: 'https://github.com/GSR2401/WebWeaveAI',
    visualType: 'rag',
  },
];

// ---------------------------------------------------------------------------
// More projects
// ---------------------------------------------------------------------------

export const additionalProjects: AdditionalProject[] = [
  {
    number: '06',
    title: 'Distributed Banking System — Paxos and 2PC',
    problem:
      'Sharded financial systems need consensus within each shard and atomic coordination when a transaction modifies accounts located in different clusters.',
    implementation:
      'Built a configurable multi-cluster banking system in Go using Paxos for replica consensus, Two-Phase Commit for cross-shard transactions, SQLite persistence, client-level locking, and RPC communication.',
    result:
      'Supported consistent intra-shard and atomic cross-shard transfers, quorum-based operation during replica failures, rollback on aborted transactions, and replica recovery through committed-history synchronization.',
    tags: ['Go', 'Paxos', 'Two-Phase Commit', 'RPC', 'SQLite', 'Distributed Transactions', 'Sharding', 'Concurrency', 'Fault Tolerance'],
    githubUrl: 'https://github.com/GSR2401/Distributed-Banking-System---Paxos-2PC-Implementation',
    diagram: 'paxos2pc',
  },
  {
    number: '07',
    title: 'Linear PBFT Consensus',
    problem:
      'Distributed replicas must agree on one transaction order even when some servers behave incorrectly or the current primary becomes unavailable.',
    implementation:
      'Implemented a PBFT-based consensus system in Go with seven RPC-connected replicas, linear transaction ordering, RSA authentication, threshold signatures, an optimistic fast path, and automatic view changes.',
    result:
      'Enabled non-faulty replicas to execute transactions in the same sequence while tolerating Byzantine replicas and automatically replacing an unresponsive primary.',
    tags: ['Go', 'PBFT', 'Byzantine Fault Tolerance', 'RPC', 'RSA', 'Threshold Signatures', 'Shamir Secret Sharing', 'View Change'],
    githubUrl: 'https://github.com/GSR2401/Linear-Pbft-Consensus',
    diagram: 'pbft-ring',
  },
  {
    number: '08',
    title: 'Fault-Tolerant Raft Key-Value Store',
    problem:
      'A distributed key-value service must remain consistent through leader failures, network partitions, server restarts, unreliable communication, and changing shard assignments.',
    implementation:
      'Built a concurrent distributed key-value store in Go using Raft leader election, replicated logs, persistent state, snapshots, log compaction, and dynamically rebalanced shards across replica groups.',
    result:
      'Passed the repository’s documented test suites covering elections, log agreement, partitions, unreliable networks, crashes, restarts, snapshots, concurrent clients, shard reconfiguration, and linearizability checks.',
    tags: ['Go', 'Raft', 'Distributed Key-Value Store', 'Leader Election', 'Log Replication', 'Snapshots', 'Sharding', 'Linearizability', 'Concurrency'],
    githubUrl: 'https://github.com/GSR2401/FaultTolerant-raft-key-value-store',
    diagram: 'raft-kv',
  },
];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export const skills: SkillCategory[] = [
  {
    id: '01',
    name: 'Languages',
    tags: ['Go', 'Python', 'Java', 'Kotlin', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: '02',
    name: 'AI and Agents',
    tags: [
      'Retrieval-Augmented Generation',
      'LLM APIs',
      'Local LLMs',
      'Multimodal AI',
      'Embeddings',
      'Semantic Search',
      'Vector Databases',
      'LlamaIndex',
      'Ollama',
      'FAISS',
      'ChromaDB',
      'SentenceTransformers',
      'BLIP',
      'Whisper',
      'PyTorch',
      'TensorFlow',
      'OpenCV',
      'YOLOv8',
    ],
  },
  {
    id: '03',
    name: 'Distributed Systems',
    tags: [
      'Paxos',
      'PBFT',
      'Raft',
      'Two-Phase Commit',
      'Consensus',
      'Replication',
      'Sharding',
      'Leader Election',
      'Write-Ahead Logging',
      'Checkpointing',
      'Fault Tolerance',
      'Concurrency',
      'Linearizability',
    ],
  },
  {
    id: '04',
    name: 'Backend and Data',
    tags: [
      'Spring Boot',
      'FastAPI',
      'Flask',
      'Django',
      'Node.js',
      'REST APIs',
      'GraphQL',
      'gRPC',
      'RPC',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'MongoDB',
      'DynamoDB',
      'Redis',
      'Cassandra',
    ],
  },
  {
    id: '05',
    name: 'Frontend',
    tags: ['React', 'Streamlit', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Interactive Data Visualization'],
  },
  {
    id: '06',
    name: 'Cloud and Infrastructure',
    tags: [
      'AWS EC2',
      'AWS Lambda',
      'Amazon S3',
      'Amazon Bedrock',
      'Amazon S3 Vectors',
      'CloudWatch',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'CI/CD',
      'Linux',
    ],
  },
  {
    id: '07',
    name: 'Observability and Testing',
    tags: [
      'Prometheus',
      'Grafana',
      'CloudWatch Metrics',
      'Structured Logging',
      'Alerting',
      'Latency Percentiles',
      'Automated Testing',
      'Regression Testing',
    ],
  },
];

// ---------------------------------------------------------------------------
// Education & publications
// ---------------------------------------------------------------------------

export const education: Degree[] = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Stony Brook University',
    location: 'Stony Brook, New York',
    dates: 'August 2024 – May 2026',
    coursework: [
      'Distributed Systems',
      'Theory of Databases',
      'Machine Learning',
      'Artificial Intelligence',
      'Computer Vision',
      'Data Visualization',
      'Operating Systems',
    ],
    roles: [
      'Research Assistant — Professor Robert Kelly — Supported CSE 416: Software Engineering.',
      'Teaching Assistant — Professor Anita Wasilewska — Supported CSE 581: Computer Science Fundamentals: Theory.',
      'Teaching Assistant — Professor Eleanor Morrison — Supported CSE 312: Legal, Social, and Ethical Issues in Information Systems.',
    ],
  },
  {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    school: 'VNR Vignana Jyothi Institute of Engineering and Technology, affiliated with JNTUH',
    location: 'Hyderabad, India',
    dates: 'August 2020 – May 2024',
    coursework: [
      'Programming Through C',
      'Data Structures',
      'Object-Oriented Programming Through C++',
      'Software Engineering',
      'Design and Analysis of Algorithms',
      'Database Management Systems',
      'Java Programming',
      'Compiler Design',
      'Operating Systems',
      'Computer Networks',
      'Data Mining',
      'Artificial Intelligence',
      'Linux Programming',
      'Machine Learning',
      'Web Technologies',
      'Internet of Things',
    ],
    roles: [
      'Research Assistant — Dr. Pasupuleti Venkata Siva Kumar — Conducted research related to Design and Analysis of Algorithms.',
      'Research Assistant — Dr. Malige Gangappa — Conducted research in deep learning, image processing, image restoration, AI-generated image recognition, and driver-distraction detection.',
    ],
  },
];

export const publications: Publication[] = [
  {
    title: 'Vehicle and Driver Based Distraction Detection Methods: An Implementation Review',
    venue: 'Journal of Emerging Technologies and Innovative Research',
    date: 'December 2023',
    url: 'https://www.jetir.org/view?paper=JETIR2312282',
  },
  {
    title: 'Reinforcing Visual Content Integrity through Image Restoration and AI Recognition',
    venue: 'International Journal for Multidisciplinary Research',
    date: 'August 2024',
    url: 'https://www.ijfmr.com/research-paper.php?id=24054',
  },
];

// ---------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------

export const writing: WritingArticle = {
  title: 'Long-Running Agent Memory and Context Compaction',
  url: 'https://medium.com/p/03eb4f1657a7?postPublishedType=initial',
  topics: [
    'Long-running agents',
    'Context compaction',
    'Hierarchical memory',
    'AI infrastructure',
    'Retrieval',
    'Distributed systems',
  ],
};
