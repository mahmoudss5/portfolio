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
    "Schedules immediate, delayed, and recurring jobs. Kafka coordinates execution across workers, while live monitoring and retries help track and recover failed jobs.",
  stack: ["NestJS", "TypeScript", "Kafka", "Redis"],
  repository: "https://github.com/mahmoudss5/Distributed-Task-Scheduler",
};

export const universitySystem = {
  title: "University Microservices",
  kind: "Distributed backend",
  description:
    "A university backend with separate services for identity, academics, and communications. It uses a transactional outbox for Kafka delivery and Redis for layered rate limiting.",
  stack: ["Java 21", "Spring Cloud", "Kafka", "MySQL"],
  repository: "https://github.com/mahmoudss5/University-Microservices-System",
};

export const skills = [
  { name: "Backend & APIs", tools: "PHP, Laravel, Java, Spring Boot, Python, FastAPI, NestJS, .NET" },
  { name: "Data & messaging", tools: "PostgreSQL, MySQL, Redis, Kafka, WebSockets" },
  { name: "Infrastructure & observability", tools: "Docker, AWS, Azure, GitHub Actions, OpenTelemetry, Grafana, k6" },
];
