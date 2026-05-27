# SpendMint — System Architecture & Data Engineering Blueprint

SpendMint is a high-performance, full-stack cost-optimization engine engineered to identify operational software subscription patterns and eliminate SaaS spend inflation.

---

## 1. System Topology Overview
[ Client UI Layer ] ───────( Payload: ToolInput[] )───────► [ Next.js API Edge Route ]
(React / Tailwind)                                          (app/api/audit/route.ts)
▲                                                              │
│ (JSON Response: AuditResult)                                 ├─► [ Logic Engine ]
└──────────────────────────────────────────────────────────────┤   (lib/auditEngine.ts)
│
▼
[ Database Cluster ]
(Supabase PostgreSQL)

## 2. Core Architectural Components

### 2.1 Client Layer (Reactive Interface)
* **Framework:** Next.js (App Router) client-side component execution.
* **State Operations:** Optimistically caches operational data matrices locally using HTML5 LocalStorage synchronization patterns to prevent data loss across sessions.
* **Presentation Engine:** Modular tailwind design constructs utilizing a unified monochromatic aesthetic with responsive, context-aware execution states (e.g., error alert modals, conditional dashboard switches instead of multi-hop network redirects).

### 2.2 Orchestration API Layer (Serverless Routes)
* **API Handler:** Next.js Route Handlers (`app/api/audit/route.ts`) executing isolated backend parsing.
* **Data Normalization Pipe:** Standardizes heterogeneous structural payloads (mapping both camelCase and snake_case properties dynamically) prior to engine ingestion to prevent parsing failures.

### 2.3 Algorithmic Cost Logic Engine
* **Execution Module:** Isolated TypeScript module (`lib/auditEngine.ts`).
* **Rule Engine Processing:** Evaluates complex multi-dimensional logic models over input structures in $O(N)$ execution time complexity:
  * *Threshold Verification:* Compares user foot-counts against baseline vendor tier constraints (e.g., Claude/ChatGPT minimum seats).
  * *Redundancy Scans:* Runs overlapping functional footprint checks (e.g., matching simultaneous Cursor and GitHub Copilot runtime configurations).
  * *Market Credit Delta:* Triggers secondary market infrastructure credit scaling rules for high-volume accounts.

### 2.4 Cloud Persistence Layer
* **Engine:** Supabase (Relational PostgreSQL Engine Instance).
* **Data Validation:** Relies on robust relational constraints alongside native execution parameters to enforce cloud telemetry mapping.

---

## 3. Data Flow Metrics Pipeline
1. Client components package application array attributes and trigger a native `POST` dispatch to `/api/audit`.
2. The route intercepts the payload, resolves environment configuration strings, and injects data attributes into the calculation module.
3. The calculation module returns a typed `AuditResult` structure.
4. The API concurrently registers tracking records into the cloud database cluster and serves a structured structural packet down to the browser UI.
5. The interface replaces structural inputs with an interactive analytics control layout dynamically.