export interface SkillItem {
  name: string;
  category: 'languages' | 'backend' | 'databases' | 'security';
  iconKey: string;
  brandColor: string;
  proficiency?: string;
}

export interface ProjectArchitecture {
  nodes: { id: string; label: string; role: string; type: 'client' | 'service' | 'db' | 'cache' | 'gateway' | 'worker' }[];
  flows: { from: string; to: string; label: string; protocol?: string }[];
  tradeOffs: {
    decision: string;
    rationale: string;
    compromise: string;
  }[];
  deepDive: string;
  benchmarks?: { label: string; value: string }[];
}

export interface Project {
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  summary: string;
  highlights: string[];
  stack: string[];
  cornerIcons: { name: string; brandColor: string }[];
  githubUrl: string;
  projectUrl: string;
  liveUrl?: string;
  image?: string;
  architecture: ProjectArchitecture;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Aymen Muhammed",
    fullName: "Aymen Muhammed Seid",
    handle: "aymen.",
    accentLetter: ".",
    role: "Backend Developer · API Design · Cybersecurity",
    headline: "Building reliable backend systems and secure infrastructure.",
    location: "Addis Ababa, Ethiopia",
    timezone: "UTC+3",
    statusBadge: "AVAILABLE FOR BACKEND & SECURITY ROLES",
    statusText: "Open to Backend Work",
    bio: "I design and build resilient backend architectures, offline-first distributed sync engines, and hardened Linux infrastructure. Focused on Go, Node.js, Java, PostgreSQL, and offensive/defensive web security.",
    email: "arebumuha77@gmail.com",
    phone: "+251977207747",
    cvFilename: "Aymen_Muhammed_Seid_CV.pdf",
    cvPath: "/Aymen_Muhammed_Seid_CV.pdf",
    socials: {
      github: "https://github.com/amu-muha",
      linkedin: "https://www.linkedin.com/in/aymen-muhammed-902991375/",
      email: "mailto:arebumuha77@gmail.com",
      phone: "tel:+251977207747",
    },
    typewriterRoles: [
      "resilient backend systems",
      "high-throughput APIs in Go & Node",
      "offline-first sync engines",
      "hardened Linux infrastructure",
    ],
  },

  about: {
    badge: "ABOUT",
    title: "Philosophy & Passion.",
    subheadline: "I don't just write endpoints. I architect fault-tolerant backend systems and secure infrastructure that balance performance with engineering precision.",
    journeyTitle: "The Journey",
    journeyText: [
      "I am an Information Systems student at Addis Ababa University (AAU), specializing in backend software engineering, API architecture, and practical cybersecurity. Engineering software in Ethiopia provides an invaluable real-world perspective on physical infrastructure constraints: network volatility, latency spikes, and transient power drops. Rather than treating these as edge cases, I design systems that assume failure by default.",
      "My core focus spans scalable services in Go, Node.js, and Java, crafting low-latency microservices with Chi, Fastify, and Express, fine-tuning connection pools in PostgreSQL and Redis, and architecting offline-first distributed sync engines that guarantee idempotent eventual consistency.",
      "On the security front, I practice offensive vulnerability research across OWASP Top 10 vectors and defensive Linux hardening with Suricata IDS. I was awarded 1st Place in a competitive Hackathon (earning an invitation to IDEEZA Cohort 7 for Hardware & AI Development) and graduated from the UNDP, UN Technology Bank & ICPSD Frontier Tech Leaders Cybersecurity Training Track.",
    ],
    liveMetrics: [
      { label: "LATENCY TARGET", value: "<15ms", color: "#34D399" },
      { label: "SYNC CAPABILITY", value: "Offline-First", color: "#FBBF24" },
      { label: "INFRASTRUCTURE", value: "Hardened Linux", color: "#38BDF8" },
      { label: "TRANSACTION INTEGRITY", value: "Strict ACID", color: "#A78BFA" },
    ],
    pillars: [
      {
        icon: "verified_user",
        accent: "text-primary",
        title: "Security Mindset",
        description: "Thinking about how systems can fail and how to protect them.",
      },
      {
        icon: "deployed_code",
        accent: "text-tertiary",
        title: "Hands-on Backend",
        description: "Building APIs and databases to learn how real systems work.",
      },
    ],
    blueprint: [
      {
        code: "04 // BACKEND",
        accent: "text-primary",
        tags: "Go · Node.js · REST · JWT",
        title: "Go and Node.js Backends",
        description: "REST APIs with authentication, middleware, and request validation.",
      },
      {
        code: "03 // CONTAINERS",
        accent: "text-secondary",
        tags: "Docker · Compose · Nginx",
        title: "Containers & Deployment",
        description: "Packaging services with Docker and running them with Compose.",
      },
      {
        code: "02 // DATABASES",
        accent: "text-tertiary",
        tags: "PostgreSQL · Redis · SQLite",
        title: "Relational Databases & Migrations",
        description: "Designing schemas and managing changes with Goose and Prisma migrations.",
      },
      {
        code: "01 // NETWORK SECURITY",
        accent: "text-error",
        tags: "Linux · Suricata · OWASP Top 10",
        title: "Security Fundamentals",
        description: "Web application security, Linux hardening, and network security basics.",
      },
    ],
  },

  skills: {
    badge: "SKILLS",
    title: "My Skills.",
    subtitle: "Backend frameworks, databases, and security tools I work with.",
    categories: [
      {
        id: "languages",
        label: "LANGUAGES",
        skills: [
          { name: "Go", brandColor: "#00ADD8", iconKey: "go" },
          { name: "TypeScript", brandColor: "#3178C6", iconKey: "typescript" },
          { name: "JavaScript", brandColor: "#F7DF1E", iconKey: "javascript" },
          { name: "Java", brandColor: "#ED8B00", iconKey: "java" },
          { name: "Dart", brandColor: "#0175C2", iconKey: "dart" },
          { name: "C++", brandColor: "#00599C", iconKey: "cpp" },
          { name: "Python", brandColor: "#3776AB", iconKey: "python" },
          { name: "SQL", brandColor: "#E38C00", iconKey: "sql" },
        ],
      },
      {
        id: "backend",
        label: "BACKEND & FRAMEWORKS",
        skills: [
          { name: "Node.js", brandColor: "#5FA04E", iconKey: "nodejs" },
          { name: "Fastify", brandColor: "#000000", iconKey: "fastify" },
          { name: "Express", brandColor: "#EEEEEE", iconKey: "express" },
          { name: "Chi", brandColor: "#00ADD8", iconKey: "chi" },
          { name: "Fiber", brandColor: "#00ADD8", iconKey: "fiber" },
          { name: "Flutter", brandColor: "#02569B", iconKey: "flutter" },
          { name: "React", brandColor: "#61DAFB", iconKey: "react" },
          { name: "Next.js", brandColor: "#FFFFFF", iconKey: "nextjs" },
        ],
      },
      {
        id: "databases",
        label: "DATABASES & CACHING",
        skills: [
          { name: "PostgreSQL", brandColor: "#4169E1", iconKey: "postgresql" },
          { name: "PostGIS", brandColor: "#4169E1", iconKey: "postgis" },
          { name: "Redis", brandColor: "#DC382D", iconKey: "redis" },
          { name: "SQLite", brandColor: "#003B57", iconKey: "sqlite" },
          { name: "Prisma", brandColor: "#2D3748", iconKey: "prisma" },
          { name: "GORM", brandColor: "#00ADD8", iconKey: "gorm" },
          { name: "IndexedDB", brandColor: "#F59E0B", iconKey: "indexeddb" },
        ],
      },
      {
        id: "security",
        label: "SECURITY & DEVOPS",
        skills: [
          { name: "Linux (Ubuntu)", brandColor: "#E95420", iconKey: "linux" },
          { name: "Docker", brandColor: "#2496ED", iconKey: "docker" },
          { name: "Nginx", brandColor: "#009639", iconKey: "nginx" },
          { name: "Git", brandColor: "#F05032", iconKey: "git" },
          { name: "GitHub", brandColor: "#FFFFFF", iconKey: "github" },
          { name: "Suricata IDS", brandColor: "#EF4444", iconKey: "suricata" },
          { name: "Burp Suite", brandColor: "#FF6633", iconKey: "burpsuite" },
          { name: "Swagger / OpenAPI", brandColor: "#85EA2D", iconKey: "swagger" },
        ],
      },
    ],
  },

  projects: [
    {
      index: "01",
      title: "Go E-Commerce Backend API",
      subtitle: "High-Throughput Distributed REST Commerce Engine",
      category: "Backend & Systems",
      status: "Production Ready",
      summary: "High-throughput REST commerce backend featuring pgx connection pooling, Goose schema migrations, Redis cache-aside invalidation, and OpenAPI/Swagger docs.",
      cornerIcons: [
        { name: "Go", brandColor: "#00ADD8" },
        { name: "PostgreSQL", brandColor: "#4169E1" },
        { name: "Redis", brandColor: "#DC382D" },
        { name: "Docker", brandColor: "#2496ED" },
      ],
      highlights: [
        "Configured robust pgx connection pool tuning (MaxConns: 50, MinConns: 10, MaxConnIdleTime: 5m) eliminating starvation during peak spikes",
        "Deterministic schema evolution with Goose versioned migrations executing within isolated transactions",
        "Sub-millisecond read path with Redis cache-aside caching pattern and atomic TTL expiration",
        "Structured logging with zap and RFC 7807 compliant problem-detail HTTP error payloads",
        "Full OpenAPI 3.0 specification auto-generated for strict contract testing",
      ],
      stack: ["Go", "Chi", "PostgreSQL (pgx)", "Redis", "Goose", "Docker", "OpenAPI/Swagger"],
      githubUrl: "https://github.com/amu-muha/go-ecommerce-api",
      projectUrl: "https://github.com/amu-muha/go-ecommerce-api#architecture",
      architecture: {
        nodes: [
          { id: "client", label: "Client Apps / SPA", role: "HTTP/2 REST Consumers", type: "client" },
          { id: "gateway", label: "Chi Router & Middlewares", role: "Auth, CORS, Rate Limit, Zap Logger", type: "gateway" },
          { id: "service", label: "Commerce Domain Services", role: "Orders, Catalog, Cart, Inventory", type: "service" },
          { id: "cache", label: "Redis Cluster", role: "Catalog Cache-Aside & Session State", type: "cache" },
          { id: "db", label: "PostgreSQL 16 (pgxpool)", role: "ACID Orders, Inventory, Users", type: "db" },
        ],
        flows: [
          { from: "client", to: "gateway", label: "HTTPS / JSON Payload", protocol: "HTTP/2" },
          { from: "gateway", to: "service", label: "Context & Claims Propagation", protocol: "Internal" },
          { from: "service", to: "cache", label: "Cache Read / Invalidation", protocol: "RESP3" },
          { from: "service", to: "db", label: "Read-Committed Transactions", protocol: "pgx/TCP" },
        ],
        tradeOffs: [
          {
            decision: "Chi router vs Gin / Fiber",
            rationale: "Chi adheres strictly to standard net/http handler signatures, avoiding custom context allocations and facilitating composable, standard-library-compliant middleware chains.",
            compromise: "Slightly more boilerplate when parsing url query parameters compared to Fiber's express-like sugar."
          },
          {
            decision: "pgx Native Driver vs database/sql + GORM",
            rationale: "Direct pgx/v5 connection pool gives explicit control over statement preparation caches, native binary PostgreSQL formats, and zero-allocation scanning.",
            compromise: "Queries are raw typed SQL; requires discipline and automated linting to prevent syntax regressions across migrations."
          },
          {
            decision: "Cache-Aside vs Write-Through Caching",
            rationale: "Catalog read workloads outweigh writes by 92:1. Cache-aside with atomic Redis pipeline invalidation on product updates keeps persistence decoupled.",
            compromise: "Risk of temporary cache stampede on expired high-traffic hot keys (mitigated via probabilistic early expiration)."
          }
        ],
        deepDive: "Built from scratch to simulate enterprise-grade transaction handling. The catalog and inventory subsystem isolates stock mutations behind SELECT FOR UPDATE row-level locks, guaranteeing zero overselling during flash purchases. Docker Compose provides instant local reproducibility with health-checked services.",
        benchmarks: [
          { label: "p99 Latency (Cached)", value: "1.4ms" },
          { label: "p99 Latency (Write Tx)", value: "8.2ms" },
          { label: "Throughput (4-core)", value: "14,800 req/s" }
        ]
      }
    },
    {
      index: "02",
      title: "Veridix — AI Content Moderation Gateway",
      subtitle: "Low-Latency Moderation Service & Prompt Defense Pipeline",
      category: "AI Infrastructure & Security",
      status: "Active Lab",
      summary: "Low-latency Fastify AI moderation microservice with prompt-injection sanitization, token-bucket rate limiting, and Prisma ORM audit logging.",
      cornerIcons: [
        { name: "Node.js", brandColor: "#5FA04E" },
        { name: "Fastify", brandColor: "#FFFFFF" },
        { name: "TypeScript", brandColor: "#3178C6" },
        { name: "Prisma", brandColor: "#2D3748" },
      ],
      highlights: [
        "Multi-stage sanitization defense against adversarial prompt injections and jailbreak escapes",
        "Deterministic content safety categorization with structured JSON schemas via Gemini 1.5 Flash",
        "Redis-backed sliding window rate limiter per API key with instantaneous 429 quota exhaustion headers",
        "Complete append-only audit trail persisting request hashes, safety scores, and latencies via Prisma",
        "Under 420ms end-to-end evaluation latency with asynchronous streaming safety checks",
      ],
      stack: ["Node.js", "Fastify", "TypeScript", "Prisma", "Gemini API", "PostgreSQL"],
      githubUrl: "https://github.com/amu-muha/veridix",
      projectUrl: "https://github.com/amu-muha/veridix#pipeline",
      architecture: {
        nodes: [
          { id: "client", label: "Inbound User Content", role: "UGC / Comments / Posts", type: "client" },
          { id: "gateway", label: "Fastify Gateway", role: "Token-Bucket Rate Limiter & Auth", type: "gateway" },
          { id: "defense", label: "Prompt Injection Sanitizer", role: "Regex + Heuristic Boundary Jailbreak Filter", type: "worker" },
          { id: "gemini", label: "Google Gemini 1.5 API", role: "Structured JSON Safety Classifier", type: "service" },
          { id: "audit", label: "Prisma ORM & PostgreSQL", role: "Immutable Audit Log & Moderation History", type: "db" },
        ],
        flows: [
          { from: "client", to: "gateway", label: "POST /v1/moderate", protocol: "HTTPS" },
          { from: "gateway", to: "defense", label: "Pre-Flight Token Scan", protocol: "Memory" },
          { from: "defense", to: "gemini", label: "Strict Schema Payload", protocol: "gRPC/HTTPS" },
          { from: "defense", to: "audit", label: "Async Audit Persistence", protocol: "TCP" },
        ],
        tradeOffs: [
          {
            decision: "Fastify over Express",
            rationale: "Fastify leverages JSON schema compilation (via ajv) for serialization, yielding 2x-3x higher I/O throughput and lower event loop overhead compared to Express.",
            compromise: "Schema validation errors require explicit serialization custom handlers to conform to unified error responses."
          },
          {
            decision: "Heuristic Sanitization Layer before LLM",
            rationale: "Filtering known prompt escape delimiters and system prompt extraction tricks locally prevents expensive external API round-trips for obvious malicious payloads.",
            compromise: "Heuristics must be continually updated as novel adversarial evasion techniques emerge."
          },
          {
            decision: "Asynchronous Audit Logging",
            rationale: "Persisting moderation logs occurs in the background tick without blocking the critical HTTP response back to the client application.",
            compromise: "A catastrophic node crash during socket close could theoretically drop an in-flight audit record."
          }
        ],
        deepDive: "Veridix addresses the critical vulnerability of untrusted user input polluting LLM moderation workflows. It enforces a defense-in-depth model: initial token-bucket rate limiting -> structural heuristic sanitization -> constrained structured inference -> tamper-evident audit storage.",
        benchmarks: [
          { label: "Gateway Overhead", value: "2.1ms" },
          { label: "Gemini Structured Latency", value: "380ms" },
          { label: "Injection Catch Rate", value: "98.4%" }
        ]
      }
    },
    {
      index: "03",
      title: "AmpShare — P2P EV Charging Marketplace",
      subtitle: "Geospatial Peer-to-Peer Energy Sharing Platform",
      category: "Geospatial & Distributed Systems",
      status: "Production Demo",
      summary: "Peer-to-peer EV charging marketplace for Addis Ababa with PostGIS geospatial discovery, real-time Socket.IO telemetry, and Docker Compose orchestration.",
      cornerIcons: [
        { name: "Next.js", brandColor: "#FFFFFF" },
        { name: "Node.js", brandColor: "#5FA04E" },
        { name: "PostGIS", brandColor: "#4169E1" },
        { name: "Socket.IO", brandColor: "#010101" },
      ],
      highlights: [
        "PostGIS spatial indexing (ST_DWithin, GiST) querying nearest available chargers within custom radial thresholds in <5ms",
        "Bidirectional WebSocket telemetry via Socket.IO streaming live kilowatt-hour charging sessions and billing increments",
        "State-machine managed charging lifecycle: Available -> Reserved -> Energized -> Settled",
        "Role-based access control segregating host charger owners from EV drivers",
        "Orchestrated with multi-stage Docker containers with environment-segregated network bridges",
      ],
      stack: ["Next.js", "Node.js", "Express", "Socket.IO", "PostgreSQL + PostGIS", "Docker"],
      githubUrl: "https://github.com/m3sudx/AmpShare",
      projectUrl: "https://github.com/m3sudx/AmpShare#readme",
      liveUrl: "https://amp-share-ivory.vercel.app/",
      image: "/projects/ampshare.png",
      architecture: {
        nodes: [
          { id: "driver", label: "EV Driver App", role: "Search, Reserve & Monitor Session", type: "client" },
          { id: "host", label: "Charger Host Station", role: "Hardware Simulator / Station Telemetry", type: "client" },
          { id: "backend", label: "Express Core Backend", role: "API Gateway, Session Finite State Machine", type: "service" },
          { id: "socket", label: "Socket.IO Real-time Engine", role: "Bidirectional Power / Cost Telemetry", type: "gateway" },
          { id: "postgis", label: "PostgreSQL 15 + PostGIS", role: "GiST Spatial Coordinates, Charging Logs", type: "db" },
        ],
        flows: [
          { from: "driver", to: "backend", label: "Spatial Query (Lat, Lng, Radius)", protocol: "REST" },
          { from: "backend", to: "postgis", label: "ST_DWithin GiST Index Scan", protocol: "SQL/TCP" },
          { from: "host", to: "socket", label: "Live Watts / Amps Telemetry", protocol: "WSS" },
          { from: "socket", to: "driver", label: "Real-time Charge & Bill Updates", protocol: "WSS" },
        ],
        tradeOffs: [
          {
            decision: "PostGIS Spatial Engine vs In-Memory Haversine",
            rationale: "PostGIS leverages native GiST R-tree indices allowing bounding box filtering, spatial clustering, and complex polygon geofencing directly inside the database.",
            compromise: "PostGIS requires specialized database extensions and spatial projection (EPSG:4326 vs EPSG:3857) transformations."
          },
          {
            decision: "Socket.IO vs Native WebSockets",
            rationale: "Socket.IO handles heartbeat reconnects, automatic fallbacks, and room-based pub/sub broadcasting cleanly for mobile clients traversing intermittent 4G mobile networks.",
            compromise: "Custom framing protocol adds slight metadata overhead compared to bare RFC 6455 WebSockets."
          },
          {
            decision: "Strict Finite State Machine for Sessions",
            rationale: "EV charging involves physical energy transfer and monetary exchange. A strict FSM prevents illegal state jumps (e.g. charging without an active reservation).",
            compromise: "Network disconnects during transition require explicit reconciliation timeouts."
          }
        ],
        deepDive: "Designed specifically to solve urban EV charging hurdles in developing metropolitan areas like Addis Ababa. Hosts monetize private chargers; drivers discover verified plug types with real-time occupancy updates, preventing wasted trips through heavy traffic.",
        benchmarks: [
          { label: "Spatial Query Latency", value: "3.2ms" },
          { label: "Socket Telemetry Sync", value: "<15ms" },
          { label: "Active Charger Capacity", value: "10,000+" }
        ]
      }
    },
    {
      index: "04",
      title: "Habeshan REMS — Offline-First Sync Engine",
      subtitle: "Idempotent Distributed Sync & Device Fingerprinting",
      category: "Distributed Sync & Offline-First",
      status: "Production Deployed",
      summary: "Fault-tolerant employee attendance system using IndexedDB (Dexie.js) offline queuing, manual JSON backup exports, SHA-256 device hashing, and Go/Fiber sync reconciliation.",
      cornerIcons: [
        { name: "Go", brandColor: "#00ADD8" },
        { name: "React", brandColor: "#61DAFB" },
        { name: "PostgreSQL", brandColor: "#4169E1" },
        { name: "TypeScript", brandColor: "#3178C6" },
      ],
      highlights: [
        "Client-side IndexedDB mutation queues using Dexie.js for 100% offline functionality in low-connectivity areas",
        "Deterministic SHA-256 device fingerprinting and client-generated UUIDv4 idempotency keys preventing replay duplication",
        "Go (Fiber) backend reconciliation engine processing batch sync payloads inside isolated database transactions",
        "Two-way conflict resolution engine leveraging logical vector clocks and server-authoritative timestamps",
        "Manual air-gapped JSON export/import mechanism for disaster recovery across remote branch networks",
      ],
      stack: ["Go (Fiber)", "PostgreSQL (GORM)", "React", "TypeScript", "Dexie.js", "SHA-256"],
      githubUrl: "https://github.com/amu-muha/habeshan-rems",
      projectUrl: "https://github.com/amu-muha/habeshan-rems#sync-protocol",
      architecture: {
        nodes: [
          { id: "client", label: "React Offline Client", role: "IndexedDB / Dexie Mutation Queue", type: "client" },
          { id: "fingerprint", label: "SHA-256 Hardware Token", role: "Tamper-Proof Device Identity", type: "worker" },
          { id: "fiber", label: "Go (Fiber) Ingestion API", role: "Batch Sync Ingestion & Idempotency Filter", type: "gateway" },
          { id: "reconciler", label: "Conflict Reconciler", role: "Vector Clock & Timestamp Arbitrator", type: "service" },
          { id: "pg", label: "PostgreSQL Database", role: "Immutable Attendance Ledger", type: "db" },
        ],
        flows: [
          { from: "client", to: "fingerprint", label: "Cryptographic Seed Generation", protocol: "Local" },
          { from: "client", to: "fiber", label: "POST /sync/batch (Gzip Payload)", protocol: "HTTPS/Offline Queue" },
          { from: "fiber", to: "reconciler", label: "Idempotent Batch Validation", protocol: "Internal" },
          { from: "reconciler", to: "pg", label: "Atomic Ledger Commit", protocol: "GORM/TCP" },
        ],
        tradeOffs: [
          {
            decision: "Client-Generated UUIDv4 + Idempotency Keys",
            rationale: "Clients assign UUIDs at creation time in IndexedDB. If an intermittent connection drops mid-request, retrying the exact same batch causes no duplicate inserts on the Go backend.",
            compromise: "Server must maintain an idempotency index table with 7-day retention."
          },
          {
            decision: "IndexedDB (Dexie.js) over LocalStorage",
            rationale: "LocalStorage is synchronous, blocking the main UI thread during bulk writes, and capped at 5MB. IndexedDB is fully asynchronous and accommodates hundreds of thousands of offline records.",
            compromise: "Schema migrations inside IndexedDB require explicit version upgrade hooks."
          },
          {
            decision: "Air-Gapped Encrypted JSON Backup / Restore",
            rationale: "Provides emergency operational continuity even during extended multi-day ISP / power outages in rural Ethiopian university branches.",
            compromise: "Operators must manually transport or upload the encrypted batch files."
          }
        ],
        deepDive: "Engineered specifically for unreliable connectivity environments. Frontends continue recording attendance records locally with sub-millisecond feedback. Once internet connectivity is restored, the client sync worker activates an exponential backoff batch sync protocol.",
        benchmarks: [
          { label: "Offline Write Time", value: "<0.8ms" },
          { label: "Batch Sync Throughput", value: "2,500 records/s" },
          { label: "Conflict Resolution Rate", value: "100% Idempotent" }
        ]
      }
    }
  ] as Project[],

  contact: {
    title: "Let's Start a Conversation",
    pitch: "Whether you have a backend role, a system that needs building, or a security-focused project, I would love to hear from you.",
    base: "Addis Ababa, Ethiopia (UTC+3)",
  },

  cv: {
    education: {
      degree: "B.Sc. in Information Systems",
      institution: "Addis Ababa University (AAU)",
      location: "Addis Ababa, Ethiopia",
      focus: "Distributed Systems, Database Systems, Network & Operating System Security, Algorithms & Data Structures",
    },
    timeline: [
      {
        institution: "Addis Ababa University",
        period: "2023 — 2028 (Expected)",
        role: "Bachelor of Science in Information Systems",
        description: "Coursework in database management, networking, distributed systems, and software engineering.",
        tags: ["Systems Architecture", "Database Management", "Network Admin", "Software Engineering"],
        accent: "primary" as const,
      },
      {
        institution: "INSA Summer Camp Training Program",
        period: "Summer 2026",
        role: "5th Batch Development Stream · Addis Ababa Science and Technology University",
        description: "Participated in an intensive summer training program covering software development, cybersecurity, network security, and technical problem-solving.",
        tags: ["Cybersecurity Labs", "Network Security", "Vulnerability Analysis", "Applied Problem Solving"],
        accent: "secondary" as const,
      },
    ],
    honors: [
      {
        title: "1st Place Hackathon Winner",
        issuer: "IDEEZA Cohort 7",
        details: "Invited to Cohort 7 for Hardware & AI Development after building an innovative system prototype addressing localized infrastructure challenges.",
        badge: "Winner / 1st Place",
        date: "2024",
      },
      {
        title: "Cybersecurity Training Track Graduate",
        issuer: "Frontier Tech Leaders Programme",
        details: "Selected for prestigious tech leadership initiative supported by the United Nations Development Programme (UNDP), UN Technology Bank, and ICPSD. Focused on defensive architectures and threat analysis.",
        badge: "Graduate / UNDP Partnered",
        date: "2024",
      },
    ],
    skills: [
      {
        category: "Languages",
        items: ["Go", "TypeScript", "JavaScript (ES6+)", "Java", "Dart", "C++", "Python", "SQL"],
      },
      {
        category: "Backend, Mobile & Data",
        items: ["Node.js", "Fastify", "Express", "Chi", "Fiber", "Flutter", "PostgreSQL", "PostGIS", "Redis", "SQLite", "Prisma", "GORM"],
      },
      {
        category: "Security & Infrastructure",
        items: ["Ubuntu Linux", "Docker", "Nginx", "Suricata IDS", "Burp Suite", "OWASP Top 10", "Git", "Bash Scripting"],
      },
    ],
  },

  securityLab: {
    title: "Cybersecurity & Systems Engineering Lab",
    subtitle: "Active experimentation across offensive vulnerability analysis, defensive intrusion detection, and computational algorithms.",
    offensiveDefensive: {
      title: "Offensive & Defensive Security",
      category: "Systems Security",
      description: "Hands-on vulnerability research, threat modeling, and defensive network monitoring across enterprise targets.",
      topics: [
        {
          label: "Web Application Security",
          details: "Systematic exploitation and remediation of OWASP Top 10 vulnerabilities (SQLi, IDOR, SSRF, XSS, CSRF) on PortSwigger Web Security Academy and OWASP Juice Shop.",
        },
        {
          label: "Traffic Interception & Analysis",
          details: "Burp Suite Professional / Community proxying, custom match & replace rules, automated fuzzing with Burp Intruder, and API parameter tampering analysis.",
        },
        {
          label: "Network Intrusion Detection (IDS)",
          details: "Configured Suricata IDS on Ubuntu Linux; authored custom signature rules to identify port scans, anomalous HTTP headers, and suspected brute-force attempts.",
        },
        {
          label: "Linux Hardening & Sandboxing",
          details: "Kernel parameter tuning (/etc/sysctl.conf), non-root Docker container isolation, iptables/ufw rule policies, SSH key-only auth, and fail2ban jails.",
        },
      ],
    },
    algorithmsSystems: {
      title: "Algorithms & Information Retrieval",
      category: "Computational Engineering",
      description: "Low-level data structures, algorithmic problem solving, and custom search engine indexing mechanics.",
      topics: [
        {
          label: "Vector Space Model Search Engine",
          details: "Implemented a complete IR pipeline from scratch in Python: Blocked Sort-Based Indexing (BSBI), Porter stemmer normalization, TF-IDF weighting, and Cosine Similarity ranked querying tested against the standard Cranfield 1400 collection.",
        },
        {
          label: "Competitive Problem Solving",
          details: "C++ implementation of high-efficiency algorithms on LeetCode: graph traversals (Dijkstra, DFS/BFS), dynamic programming, sliding window, and two-pointer optimizers.",
        },
        {
          label: "Systems & Memory Mechanics",
          details: "Deep exploration of memory layouts, cache-conscious data layout, POSIX system calls, socket programming, and concurrent goroutine coordination.",
        },
      ],
    },
  },

  currentlyLearning: [
    {
      index: "01",
      icon: "security",
      accent: "text-tertiary-fixed",
      hoverBorder: "hover:border-tertiary-fixed",
      title: "Cybersecurity & PenTesting",
      description: "Learning how attacks work so I can build safer applications.",
    },
    {
      index: "02",
      icon: "terminal",
      accent: "text-secondary-fixed",
      hoverBorder: "hover:border-secondary-fixed",
      title: "DevOps Engineering",
      description: "Practicing CI/CD pipelines and automated deployment.",
    },
    {
      index: "03",
      icon: "cloud",
      accent: "text-primary-fixed",
      hoverBorder: "hover:border-primary-fixed",
      title: "Backend Engineering",
      description: "Building larger APIs with Go, PostgreSQL, and clean project structure.",
    },
    {
      index: "04",
      icon: "layers",
      accent: "text-tertiary-fixed",
      hoverBorder: "hover:border-tertiary-fixed",
      title: "Docker & Deployment",
      description: "Going deeper into Docker and reproducible deployments.",
    },
    {
      index: "05",
      icon: "memory",
      accent: "text-secondary-fixed",
      hoverBorder: "hover:border-secondary-fixed",
      title: "System Administration",
      description: "Getting more comfortable with Linux, services, and permissions.",
    },
    {
      index: "06",
      icon: "lan",
      accent: "text-primary-fixed",
      hoverBorder: "hover:border-primary-fixed",
      title: "Network Security",
      description: "Understanding how networks work and how they are protected.",
    },
  ],
};
