export const links = {
  email: "mahmood444e@gmail.com",
  github: "https://github.com/mahmoudss5",
  linkedin: "https://linkedin.com/in/hmoudalaa",
  resume: "/Mahmoud-Alaa-CV.pdf",
};

export const currentJob = {
  company: "Siyaq",
  role: "PHP Backend Developer",
  period: "Nov 2026 – Present",
  details: [
    "Developing an internal PHP package and Laravel REST APIs for microservices, including integration with a payment service.",
    "Building real-time event broadcasting, configuring session and cache storage, and contributing to automated builds and deployments.",
  ],
  current: true,
};

export const experience = [
  currentJob,
  {
    company: "Infinity X Solutions",
    role: "Python Backend Developer Intern",
    period: "Jul 2026 – Oct 2026",
    current: false,
    details: [
      "Built asynchronous REST endpoints and Celery jobs, plus scraping and parsing pipelines backed by PostgreSQL.",
      "Integrated third-party AI APIs into document processing workflows and maintained CI/CD with GitHub Actions.",
    ],
  },
  {
    company: "EJADA",
    role: "Software Engineering Intern",
    period: "Jul 2026 – Aug 2026",
    current: false,
    details: [
      "Developed and debugged Microsoft Dynamics CRM components in C# for the Enterprise Solutions team.",
    ],
  },
];

export const psTracker = {
  title: "PS Tracker",
  kind: "ICPC training platform",
  description:
    "I built a platform that gives ICPC coaches one place to track progress, sync Codeforces submissions, and see who’s online in real time. I deployed it on AWS.",
  stack: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "AWS"],
  url: "https://pstracker.tech",
  repository: "https://github.com/mahmoudss5/PsTracker",
  benchmark: [
    { value: "17.5 ms", label: "p95 latency" },
    { value: "499", label: "Peak virtual users" },
    { value: "65K+", label: "Requests" },
  ],
};

export const taskFlow = {
  title: "TaskFlow",
  kind: "Distributed task scheduler",
  description:
    "A background job platform for running work immediately, scheduling it for later, or repeating it on a cron schedule. A React dashboard shows job progress, failures, and generated reports.",
  stack: ["NestJS", "TypeScript", "Kafka", "Redis", "MySQL", "React", "Docker Compose"],
  highlights: [
    {
      title: "Priority aging and leader election",
      description:
        "The scheduler raises the priority of jobs that have been waiting. A renewable Redis lease lets one scheduler replica dispatch due jobs at a time.",
    },
    {
      title: "Kafka workers and backpressure",
      description:
        "A Kafka consumer group distributes work across replicas. The scheduler holds back new work when consumer lag grows, and each worker limits its concurrent jobs.",
    },
    {
      title: "Dispatch deduplication and atomic claims",
      description:
        "Redis idempotency keys reduce repeat dispatch, and an atomic MySQL state change lets only one worker claim a pending job.",
    },
    {
      title: "Worker recovery and failure handling",
      description:
        "Expired Redis heartbeats trigger requeueing for jobs left by a lost worker. Failed jobs retry with exponential backoff. Permanent failures are recorded in MySQL and published to a Kafka dead-letter queue.",
    },
    {
      title: "Graceful shutdown and live monitoring",
      description:
        "Workers wait for active jobs to finish during shutdown. WebSocket updates show job status, queue depth, and worker activity in the React dashboard.",
    },
    {
      title: "API and runtime",
      description:
        "The NestJS REST API uses JWTs, role checks, and Redis rate limiting. Swagger documents the API, and Docker Compose runs the stack behind NGINX with dependency health checks.",
    },
  ],
  repository: "https://github.com/mahmoudss5/Distributed-Task-Scheduler",
};

export const universitySystem = {
  title: "University Microservices",
  kind: "Distributed backend",
  description:
    "A university platform for enrollment, course materials, chat, and notifications. Academic Core uses Hexagonal Architecture alongside separate services for identity, communication, and audit logging.",
  stack: ["Java 21", "Spring Boot", "Spring Cloud", "Kafka", "Redis", "MySQL", "Amazon S3", "Docker Compose"],
  highlights: [
    {
      title: "Ports and Adapters in Academic Core",
      description:
        "In Academic Core, REST controllers and Kafka consumers invoke application use cases through inbound ports. Outbound ports keep course and enrollment rules independent of JPA persistence, Kafka publishing, and S3 storage.",
    },
    {
      title: "Database per Service, discovery, and API composition",
      description:
        "Each domain service owns its MySQL database. Eureka handles service discovery, and Spring Cloud Gateway uses OpenFeign to aggregate dashboard data as a Backend for Frontend (BFF).",
    },
    {
      title: "Transactional Outbox and event-driven workflows",
      description:
        "Academic changes and event records commit together. A relay publishes to Kafka with at-least-once semantics and retries with backoff. IAM events update a local user read model, and the audit service deduplicates consumed records.",
    },
    {
      title: "Concurrency, Strategy, and Facade",
      description:
        "Pessimistic row locking protects course capacity during concurrent enrollments. The Strategy pattern selects academic standing rules, and a Facade assembles the student dashboard.",
    },
    {
      title: "Resilience4j, Redis, and Lua",
      description:
        "Circuit breakers, retries, bulkheads, and fallbacks protect selected downstream calls. Redis caches common reads. Redis sorted sets and atomic Lua enforce sliding-window limits at the gateway and in IAM through Spring AOP.",
    },
    {
      title: "Authentication, real-time messaging, and storage",
      description:
        "JWTs and role-based authorization protect APIs. Authenticated STOMP over WebSockets delivers chat and notifications, and presigned Amazon S3 URLs let clients transfer course files directly.",
    },
    {
      title: "Delivery and performance testing",
      description:
        "Docker Compose runs the stack, a GitHub Actions matrix builds and tests backend modules, and k6 exercises gateway traffic and concurrent enrollment.",
    },
  ],
  repository: "https://github.com/mahmoudss5/University-Microservices-System",
};

export const skills = [
  { name: "Backend & APIs", tools: "PHP, Laravel, Java, Spring Boot, Python, FastAPI, NestJS, .NET" },
  { name: "Data & messaging", tools: "PostgreSQL, MySQL, Redis, Kafka, WebSockets" },
  { name: "Infrastructure & observability", tools: "Docker, AWS, Azure, GitHub Actions, OpenTelemetry, Grafana, k6" },
];
