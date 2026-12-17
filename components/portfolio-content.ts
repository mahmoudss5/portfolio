export const links = {
  email: "mahmood444e@gmail.com",
  github: "https://github.com/mahmoudss5",
  linkedin: "https://linkedin.com/in/hmoudalaa",
  resume: "/Mahmoud-Alaa-CV.pdf",
};

export type Job = {
  company: string;
  role: string;
  period: string;
  details: string[];
  current: boolean;
};

export const currentJob: Job = {
  company: "Siyaq",
  role: "PHP Backend Developer",
  period: "Nov 2026 – Present",
  details: [
    "Developing an internal PHP package and Laravel REST APIs, including integration with a payment service.",
    "Building real-time event broadcasting, configuring session and cache storage, and contributing to automated builds and deployments.",
  ],
  current: true,
};

export const experience: Job[] = [
  currentJob,
  {
    company: "Infinity X Solutions",
    role: "Python Backend Developer Intern",
    period: "Jul 2026 – Oct 2026",
    current: false,
    details: [
      "Backend engineer on a 3-person team building ClearPass, an AI-powered background verification platform for MENA hiring.",
      "Built asynchronous REST endpoints and Celery jobs, plus scraping and parsing pipelines backed by PostgreSQL.",
      "Integrated third-party AI APIs into document processing workflows and maintained CI/CD with GitHub Actions.",
    ],
  },
  {
    company: "EJADA",
    role: "Software Engineering Intern",
    period: "Jun 2026 – Jul 2026",
    current: false,
    details: [
      "Developed and debugged Microsoft Dynamics CRM components in C# for the Enterprise Solutions team.",
    ],
  },
];

export type Highlight = { title: string; description: string };

/* ---------- Architecture diagrams ----------
   Coordinates are in px inside a fixed-size diagram box.
   `on` lists the walkthrough steps (1-based) where an element is highlighted. */
export type DiagramNode = {
  x: number; y: number; w: number; h: number;
  title: string; sub: string; on: number[];
  variant?: "external" | "stack";
};
export type DiagramSegment = { from: [number, number]; to: [number, number]; on: number[]; head?: boolean };
export type DiagramLabel = { text: string; x: number; y: number; w: number; on: number[] };
export type Diagram = {
  id: string;
  width: number;
  height: number;
  summary: string;
  band?: { x: number; y: number; w: number; h: number; label: string; on: number[] };
  nodes: DiagramNode[];
  segments: DiagramSegment[];
  labels: DiagramLabel[];
  steps: { title: string; text: string }[];
};

export const psDiagram: Diagram = {
  id: "ps",
  width: 1000,
  height: 384,
  summary:
    "Coaches use a React dashboard backed by a Spring Boot API on AWS, with PostgreSQL for data, Redis for cache and presence, and Codeforces as the source of submissions.",
  band: { x: 304, y: 112, w: 664, h: 256, label: "AWS", on: [5] },
  nodes: [
    { x: 0, y: 150, w: 176, h: 72, title: "Coach dashboard", sub: "React · TanStack", on: [1, 4] },
    { x: 336, y: 150, w: 200, h: 72, title: "Spring Boot API", sub: "REST · STOMP · JWT", on: [1, 2, 3, 4, 5] },
    { x: 744, y: 24, w: 200, h: 72, title: "Codeforces API", sub: "external · submissions", on: [2], variant: "external" },
    { x: 744, y: 150, w: 200, h: 72, title: "PostgreSQL", sub: "trainees · progress", on: [3, 5] },
    { x: 744, y: 276, w: 200, h: 72, title: "Redis", sub: "cache · presence TTL", on: [3, 4, 5] },
  ],
  segments: [
    { from: [176, 174], to: [335, 174], on: [1], head: true },
    { from: [336, 198], to: [177, 198], on: [4], head: true },
    { from: [536, 186], to: [743, 186], on: [3, 5], head: true },
    { from: [436, 150], to: [436, 60], on: [2] },
    { from: [436, 60], to: [743, 60], on: [2], head: true },
    { from: [436, 222], to: [436, 312], on: [3, 4] },
    { from: [436, 312], to: [743, 312], on: [3, 4], head: true },
  ],
  labels: [
    { text: "REST", x: 232, y: 146, w: 48, on: [1] },
    { text: "STOMP", x: 228, y: 210, w: 56, on: [4] },
    { text: "JPA", x: 620, y: 158, w: 40, on: [3, 5] },
    { text: "RestClient sync", x: 526, y: 32, w: 128, on: [2] },
    { text: "cache · heartbeats", x: 518, y: 324, w: 144, on: [3, 4] },
  ],
  steps: [
    { title: "Coach opens the dashboard", text: "A coach signs in with a JWT and loads trainee progress from the Spring Boot REST API." },
    { title: "Sync from Codeforces", text: "The API pulls trainees’ submissions from the Codeforces API with RestClient, so coaches don’t have to check each profile by hand." },
    { title: "Store and cache", text: "Trainees and their progress are stored in PostgreSQL, and Redis caches the reads coaches make most often." },
    { title: "Who’s online, live", text: "Presence is tracked in Redis with TTLs, and changes are pushed to the dashboard over WebSocket (STOMP)." },
    { title: "Proven under load", text: "The backend runs on AWS behind NGINX and a load balancer. In a k6 test it held a 17.5 ms p95 latency at 499 virtual users across 65K+ requests." },
  ],
};

export const taskFlowDiagram: Diagram = {
  id: "tf",
  width: 1000,
  height: 392,
  summary:
    "A NestJS API takes jobs in, a leader-elected scheduler dispatches them through Kafka, and a worker group runs them, with Redis coordinating and MySQL as the source of truth.",
  nodes: [
    { x: 0, y: 24, w: 176, h: 72, title: "React dashboard", sub: "WebSocket · live", on: [1, 6] },
    { x: 0, y: 164, w: 176, h: 72, title: "NestJS API", sub: "JWT · rate limit", on: [1, 6] },
    { x: 274, y: 24, w: 176, h: 72, title: "Redis", sub: "lease · heartbeats", on: [2, 3, 4, 5] },
    { x: 274, y: 164, w: 176, h: 72, title: "Scheduler ×2", sub: "leader · aging", on: [2, 3] },
    { x: 274, y: 304, w: 176, h: 72, title: "MySQL", sub: "jobs · atomic claims", on: [1, 2, 4] },
    { x: 548, y: 164, w: 176, h: 72, title: "Kafka", sub: "jobs topic", on: [3, 4] },
    { x: 822, y: 164, w: 176, h: 72, title: "Workers ×3", sub: "consumer group", on: [4, 5, 6], variant: "stack" },
    { x: 548, y: 304, w: 176, h: 72, title: "Dead-letter queue", sub: "Kafka · failed jobs", on: [5] },
  ],
  segments: [
    { from: [59, 96], to: [59, 163], on: [1], head: true },
    { from: [117, 164], to: [117, 97], on: [6], head: true },
    { from: [88, 236], to: [88, 340], on: [1] },
    { from: [88, 340], to: [273, 340], on: [1], head: true },
    { from: [362, 304], to: [362, 237], on: [2], head: true },
    { from: [362, 164], to: [362, 97], on: [2, 3], head: true },
    { from: [450, 200], to: [547, 200], on: [3], head: true },
    { from: [724, 200], to: [821, 200], on: [4], head: true },
    { from: [910, 164], to: [910, 60], on: [4, 5] },
    { from: [910, 60], to: [451, 60], on: [4, 5], head: true },
    { from: [910, 236], to: [910, 340], on: [5] },
    { from: [910, 340], to: [725, 340], on: [5], head: true },
  ],
  labels: [
    { text: "REST · WS", x: 129, y: 122, w: 80, on: [1, 6] },
    { text: "store job", x: 141, y: 312, w: 80, on: [1] },
    { text: "due jobs", x: 374, y: 262, w: 72, on: [2] },
    { text: "lease", x: 374, y: 122, w: 48, on: [2, 3] },
    { text: "dispatch", x: 467, y: 172, w: 64, on: [3] },
    { text: "consume", x: 741, y: 172, w: 64, on: [4] },
    { text: "heartbeats", x: 636, y: 32, w: 88, on: [4, 5] },
    { text: "after retries", x: 765, y: 352, w: 104, on: [5] },
  ],
  steps: [
    { title: "Submit a job", text: "A job comes in through the NestJS API (JWT, Redis rate limiting) to run now, later, or on a cron schedule, and is stored in MySQL." },
    { title: "Elect a leader", text: "Scheduler replicas compete for a renewable Redis lease. Only the leader reads due jobs from MySQL, and priority aging lifts jobs that have waited." },
    { title: "Dispatch to Kafka", text: "The leader publishes due jobs to Kafka. Redis idempotency keys stop repeat dispatch, and it holds back new work when consumer lag grows." },
    { title: "Workers execute", text: "A Kafka consumer group spreads jobs across workers. An atomic MySQL update lets only one worker claim each job, and workers send heartbeats to Redis." },
    { title: "Handle failure", text: "Failed jobs retry with exponential backoff, and permanent failures go to a Kafka dead-letter queue. If a worker’s heartbeat expires, its jobs are requeued." },
    { title: "Watch it live", text: "WebSocket updates stream job status, queue depth, and worker activity to the React dashboard." },
  ],
};

export const universityDiagram: Diagram = {
  id: "uni",
  width: 1000,
  height: 392,
  summary:
    "A gateway fronts four services that each own their MySQL database. They talk through Kafka events, with Eureka for discovery and S3 for course files.",
  nodes: [
    { x: 0, y: 174, w: 160, h: 72, title: "React client", sub: "REST · STOMP", on: [1, 5] },
    { x: 240, y: 162, w: 184, h: 96, title: "API Gateway", sub: "Spring Cloud · JWT · Lua rate limit · BFF", on: [1, 2, 3, 5] },
    { x: 240, y: 24, w: 184, h: 64, title: "Eureka", sub: "service discovery", on: [2] },
    { x: 520, y: 24, w: 184, h: 64, title: "IAM", sub: "own MySQL", on: [2, 4] },
    { x: 520, y: 112, w: 184, h: 64, title: "Academic Core", sub: "hexagonal · MySQL", on: [2, 3, 4] },
    { x: 520, y: 200, w: 184, h: 64, title: "Communication", sub: "STOMP · MySQL", on: [2, 4, 5] },
    { x: 520, y: 288, w: 184, h: 64, title: "Audit", sub: "dedupe · MySQL", on: [2, 4] },
    { x: 800, y: 24, w: 160, h: 328, title: "Kafka", sub: "event bus · at-least-once", on: [4] },
    { x: 0, y: 316, w: 160, h: 64, title: "Amazon S3", sub: "course files", on: [5] },
  ],
  segments: [
    { from: [160, 198], to: [239, 198], on: [1], head: true },
    { from: [240, 222], to: [161, 222], on: [5], head: true },
    { from: [332, 162], to: [332, 89], on: [2], head: true },
    { from: [424, 210], to: [472, 210], on: [2, 3] },
    { from: [472, 56], to: [472, 320], on: [2, 3] },
    { from: [472, 56], to: [519, 56], on: [2], head: true },
    { from: [472, 144], to: [519, 144], on: [2, 3], head: true },
    { from: [472, 232], to: [519, 232], on: [2, 5], head: true },
    { from: [472, 320], to: [519, 320], on: [2], head: true },
    { from: [704, 56], to: [799, 56], on: [4], head: true },
    { from: [704, 144], to: [799, 144], on: [4], head: true },
    { from: [800, 232], to: [705, 232], on: [4], head: true },
    { from: [800, 320], to: [705, 320], on: [4], head: true },
    { from: [80, 246], to: [80, 315], on: [5], head: true },
  ],
  labels: [
    { text: "REST", x: 180, y: 170, w: 40, on: [1] },
    { text: "STOMP", x: 176, y: 234, w: 48, on: [5] },
    { text: "lookup", x: 344, y: 117, w: 56, on: [2] },
    { text: "outbox", x: 724, y: 116, w: 56, on: [4] },
    { text: "presigned", x: 92, y: 273, w: 80, on: [5] },
  ],
  steps: [
    { title: "Enter at the gateway", text: "Every request goes through Spring Cloud Gateway, which checks the JWT and applies a sliding-window rate limit with Redis and Lua." },
    { title: "Discover and compose", text: "Eureka resolves where each service runs, and the gateway assembles the student dashboard with OpenFeign as a Backend for Frontend." },
    { title: "Enroll safely", text: "Academic Core runs its use cases behind ports and adapters. Pessimistic row locks protect course capacity during concurrent enrollments." },
    { title: "Publish events", text: "Changes and their event records commit together, and an outbox relay publishes them to Kafka. IAM events update read models, and Audit deduplicates what it consumes." },
    { title: "Real time and files", text: "Chat and notifications reach the client over authenticated STOMP, and course files move straight to and from Amazon S3 with presigned URLs." },
  ],
};

export const psTracker = {
  title: "PS Tracker",
  kind: "ICPC training platform · Featured",
  description:
    "I built a platform that gives ICPC coaches one place to track progress, sync Codeforces submissions, and see who’s online in real time. I deployed it on AWS with a GitHub Actions CI/CD pipeline.",
  stack: ["Java 21", "Spring Boot", "React", "PostgreSQL", "Redis", "WebSocket (STOMP)", "AWS", "Docker", "NGINX"],
  url: "https://pstracker.tech",
  repository: "https://github.com/mahmoudss5/PsTracker",
  benchmark: [
    { value: 17.5, decimals: 1, suffix: " ms", label: "p95 latency" },
    { value: 499, decimals: 0, suffix: "", label: "Peak virtual users" },
    { value: 65, decimals: 0, suffix: "K+", label: "Requests" },
  ],
  diagram: psDiagram,
};

export const taskFlow = {
  title: "TaskFlow",
  kind: "Distributed task scheduler",
  description:
    "A background job platform for running work immediately, scheduling it for later, or repeating it on a cron schedule. A React dashboard shows job progress, failures, and generated reports.",
  stack: ["NestJS", "TypeScript", "Kafka", "Redis", "MySQL", "React", "Docker Compose"],
  highlights: [
    { title: "Priority aging and leader election", description: "The scheduler raises the priority of jobs that have been waiting. A renewable Redis lease lets one scheduler replica dispatch due jobs at a time." },
    { title: "Kafka workers and backpressure", description: "A Kafka consumer group distributes work across replicas. The scheduler holds back new work when consumer lag grows, and each worker limits its concurrent jobs." },
    { title: "Dispatch deduplication and atomic claims", description: "Redis idempotency keys reduce repeat dispatch, and an atomic MySQL state change lets only one worker claim a pending job." },
    { title: "Worker recovery and failure handling", description: "Expired Redis heartbeats trigger requeueing for jobs left by a lost worker. Failed jobs retry with exponential backoff. Permanent failures are recorded in MySQL and published to a Kafka dead-letter queue." },
    { title: "Graceful shutdown and live monitoring", description: "Workers wait for active jobs to finish during shutdown. WebSocket updates show job status, queue depth, and worker activity in the React dashboard." },
    { title: "API and runtime", description: "The NestJS REST API uses JWTs, role checks, and Redis rate limiting. Swagger documents the API, and Docker Compose runs the stack behind NGINX with dependency health checks." },
  ] as Highlight[],
  repository: "https://github.com/mahmoudss5/Distributed-Task-Scheduler",
  diagram: taskFlowDiagram,
};

export const universitySystem = {
  title: "University Microservices",
  kind: "Distributed backend",
  description:
    "A university platform for enrollment, course materials, chat, and notifications. Academic Core uses Hexagonal Architecture alongside separate services for identity, communication, and audit logging.",
  stack: ["Java 21", "Spring Boot", "Spring Cloud", "Kafka", "Redis", "MySQL", "Amazon S3", "Docker Compose"],
  highlights: [
    { title: "Ports and Adapters in Academic Core", description: "In Academic Core, REST controllers and Kafka consumers invoke application use cases through inbound ports. Outbound ports keep course and enrollment rules independent of JPA persistence, Kafka publishing, and S3 storage." },
    { title: "Database per Service, discovery, and API composition", description: "Each domain service owns its MySQL database. Eureka handles service discovery, and Spring Cloud Gateway uses OpenFeign to aggregate dashboard data as a Backend for Frontend (BFF)." },
    { title: "Transactional Outbox and event-driven workflows", description: "Academic changes and event records commit together. A relay publishes to Kafka with at-least-once semantics and retries with backoff. IAM events update a local user read model, and the audit service deduplicates consumed records." },
    { title: "Concurrency, Strategy, and Facade", description: "Pessimistic row locking protects course capacity during concurrent enrollments. The Strategy pattern selects academic standing rules, and a Facade assembles the student dashboard." },
    { title: "Resilience4j, Redis, and Lua", description: "Circuit breakers, retries, bulkheads, and fallbacks protect selected downstream calls. Redis caches common reads. Redis sorted sets and atomic Lua enforce sliding-window limits at the gateway and in IAM through Spring AOP." },
    { title: "Authentication, real-time messaging, and storage", description: "JWTs and role-based authorization protect APIs. Authenticated STOMP over WebSockets delivers chat and notifications, and presigned Amazon S3 URLs let clients transfer course files directly." },
    { title: "Delivery and performance testing", description: "Docker Compose runs the stack, a GitHub Actions matrix builds and tests backend modules, and k6 exercises gateway traffic and concurrent enrollment." },
  ] as Highlight[],
  repository: "https://github.com/mahmoudss5/University-Microservices-System",
  diagram: universityDiagram,
};

export const tickerWords = ["event-driven backends", "real-time features", "APIs tested under load", "training tools for ICPC"];

export const stackStrip = ["Laravel", "PHP", "Java 21", "Spring Boot", "Python", "FastAPI", "NestJS", "Kafka", "Redis", "PostgreSQL", "MySQL", "Docker", "AWS", "GitHub Actions", "k6"];

export const skills = [
  { name: "Backend & APIs", tools: ["PHP", "Laravel", "Java", "Spring Boot", "Python", "FastAPI", "NestJS", ".NET"] },
  { name: "Data & messaging", tools: ["PostgreSQL", "MySQL", "Redis", "Kafka", "WebSockets"] },
  { name: "Infrastructure & observability", tools: ["Docker", "AWS", "Azure", "GitHub Actions", "OpenTelemetry", "Grafana", "k6"] },
];

export const communityStats = [
  { value: 700, suffix: "+", label: "Members in the community", count: true },
  { value: 3000, suffix: "+", label: "Programming problems solved", count: true },
  { text: "Specialist", suffix: "1400+", label: "Codeforces rating", count: false },
  { text: "2025", suffix: "", label: "ECPC finalist", count: false },
];
