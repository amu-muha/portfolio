# Aymen Muhammed Seid

Backend Developer & Cybersecurity Practitioner based in Addis Ababa, Ethiopia.  
B.Sc. in Information Systems at Addis Ababa University (AAU).

- **GitHub:** [@amu-muha](https://github.com/amu-muha)
- **LinkedIn:** [aymen-muhammed-902991375](https://www.linkedin.com/in/aymen-muhammed-902991375/)
- **Email:** arebumuha77@gmail.com
- **Website:** [aymenmuhammed.vercel.app](https://aymenmuhammed.vercel.app)

---

## About Me

I design and build resilient backend architectures, offline-first distributed sync engines, and hardened Linux infrastructure. Engineering software in Addis Ababa gives me a practical perspective on real-world infrastructure constraints—network volatility, latency spikes, and transient power drops—so I build systems that assume failure by default.

On the security side, I practice both offensive analysis (OWASP Top 10 vulnerability research on PortSwigger Web Security Academy and OWASP Juice Shop, Burp Suite traffic inspection) and defensive hardening (Suricata IDS rule authoring on Ubuntu Linux, kernel tuning, and non-root container isolation).

### Core Technical Focus

- **Languages:** Go, TypeScript, JavaScript (ES6+), Java, Dart, C++, Python, SQL
- **Backend & Frameworks:** Node.js (Fastify, Express), Go (Chi, Fiber), Flutter, React, Next.js
- **Databases & Caching:** PostgreSQL, PostGIS, Redis, SQLite, Prisma, GORM, IndexedDB
- **Security & DevOps:** Ubuntu Linux, Docker, Nginx, Suricata IDS, Burp Suite, OWASP Top 10, Git, OpenAPI/Swagger

---

## Featured Projects

The portfolio showcases four systems with expandable **Architecture & trade-offs** breakdowns (system nodes, decision vs. rationale vs. compromise, and benchmarks):

1. **Go E-Commerce Backend API** ([Source](https://github.com/amu-muha/go-ecommerce-api))
   - High-throughput REST commerce backend in Go using Chi and native `pgx/v5` connection pooling.
   - Deterministic schema evolution with Goose migrations, Redis cache-aside invalidation, Zap structured logging, and OpenAPI 3.0 docs.

2. **Veridix — AI Content Moderation Gateway** ([Source](https://github.com/amu-muha/veridix))
   - Low-latency Fastify + TypeScript moderation microservice with multi-stage prompt-injection sanitization.
   - Token-bucket rate limiting, structured JSON safety classification via Gemini, and append-only Prisma audit logging.

3. **AmpShare — P2P EV Charging Marketplace** ([Source](https://github.com/m3sudx/AmpShare))
   - Peer-to-peer EV charging platform for Addis Ababa with PostGIS spatial indexing (`ST_DWithin`, GiST) for sub-5ms charger discovery.
   - Real-time bidirectional Socket.IO telemetry, finite-state-machine session lifecycle, and Docker Compose orchestration.

4. **Habeshan REMS — Offline-First Sync Engine** ([Source](https://github.com/amu-muha/habeshan-rems))
   - Fault-tolerant attendance and sync engine using IndexedDB (`Dexie.js`) offline mutation queues, SHA-256 device fingerprinting, and UUIDv4 idempotency keys.
   - Go (Fiber) batch reconciliation with vector-clock conflict resolution and air-gapped JSON backup/restore.

---

## Experience, Education & Security Lab

- **Addis Ababa University (2023 — 2028 Expected):** B.Sc. in Information Systems — Systems Architecture, Database Management, Network Administration, Software Engineering.
- **INSA Summer Camp Training Program (Summer 2026):** 5th Batch Development Stream at Addis Ababa Science and Technology University — Cybersecurity Labs, Network Security, Vulnerability Analysis, Applied Problem Solving.
- **1st Place Hackathon Winner — IDEEZA Cohort 7 (2024):** Invited for Hardware & AI Development.
- **Cybersecurity Training Track Graduate — Frontier Tech Leaders Programme (2024):** Supported by UNDP, UN Technology Bank, and ICPSD.
- **Cybersecurity & Systems Engineering Lab:** Hands-on offensive/defensive web & network security, plus a Vector Space Model search engine (BSBI, TF-IDF, Cosine Similarity) and C++ algorithmic problem solving.

---

## Portfolio Architecture & Design

- **Tech Stack:** Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS.
- **Editorial Light Design:** Surface palette (`#fbf8ff` / `#ffffff` / `#f4f2ff`) with `#2346d5` primary accents, Syne display headings, Plus Jakarta Sans body copy, JetBrains Mono technical labels, and Material Symbols icons.
- **Sections:** Sticky glassmorphic `Header` with scrollspy, `Hero` with CV download (`public/Aymen_Muhammed_Seid_CV.pdf`), `About` with technical blueprint stack & live metrics, `Skills` 4-column editorial matrix, `Projects` horizontal snap carousel with `01 / 04` controls, `Experience` architectural timeline & security lab, dark `Currently Learning` grid, `Contact` Formspree form, and 3-column `Footer`.
- **Static & Hardened:** Static Next.js build (`npm run build`) with security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`) configured in `next.config.ts`.

---

## Running Locally

```bash
# Clone the repository
git clone https://github.com/amu-muha/portfolio.git
cd Portfolio

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To build and run the production server:

```bash
npm run build
npm run start
```

---

## License

MIT © [Aymen Muhammed Seid](https://github.com/amu-muha)
