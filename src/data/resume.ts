// Content sourced from AI-Engineer-resume.md. Edit here to update the site.

export const profile = {
  name: "Michael Brew",
  title: "AI Engineer & Senior Software Engineer",
  tagline:
    "I build reliable, production-grade AI systems — from RAG pipelines and LLM evaluation to the distributed backends that run them.",
  location: "Ghana · Open to remote opportunities",
  email: "themichaelbrew@gmail.com",
  links: {
    github: "https://github.com/M-Brew",
    linkedin: "https://www.linkedin.com/in/michael-brew-901a1a164/",
  },
};

export const about: string[] = [
  "I'm an AI Engineer and Senior Software Engineer with nearly 10 years of experience designing, building and deploying scalable production systems. My background spans backend engineering, distributed systems, cloud infrastructure and AI-driven application development.",
  "Lately my focus has been on the AI side of the stack: building transformer architectures from first principles, production-oriented Retrieval-Augmented Generation (RAG) systems and frameworks for evaluating LLM applications. I built Nale, a RAG-powered legal research assistant that is actively used by small law firms and law students.",
  "I combine strong software engineering fundamentals with practical AI engineering — LLM integration, retrieval pipelines, embeddings, semantic search, prompt engineering, evaluation and production system design. I care about building AI systems that are reliable, scalable and genuinely useful.",
];

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    period: "2025 — Present",
    role: "Chief Technology Officer",
    company: "Ivory",
    location: "Remote",
    points: [
      "Architected and shipped multiple core SaaS products from zero to launch, including a high-availability logistics management ecosystem spanning Web, iOS and Android.",
      "Designed microservice architectures with containerized services on Docker and Kubernetes, achieving 99.9% system reliability.",
      "Built REST APIs with Node.js/Express and Python/FastAPI on PostgreSQL and MongoDB; deployed on AWS (ECS, RDS, Lambda, S3) provisioned via Terraform, with GitHub Actions CI/CD.",
    ],
    tags: ["Node.js", "FastAPI", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "Terraform"],
  },
  {
    period: "2024 — Present",
    role: "Lead Software Engineer / ML Engineer",
    company: "Turing",
    location: "USA (Remote)",
    points: [
      "Led the training and implementation of domain-specific AI models and the intelligent full-stack architectures around them.",
      "Fine-tuned deep learning models with PyTorch, improving response accuracy, contextual relevance and throughput for enterprise clients.",
      "Engineered scalable AI/ML pipelines and microservices, and designed PostgreSQL schemas for high-throughput AI inference workloads. Managed an agile team of engineers.",
    ],
    tags: ["Python", "PyTorch", "Node.js", "Docker", "PostgreSQL"],
  },
  {
    period: "2023 — 2024",
    role: "Software Engineer",
    company: "MaxSold",
    location: "Canada (Remote)",
    points: [
      "Developed core modules for a high-traffic, location-based estate auction and bidding platform.",
      "Built responsive UIs with Next.js and TypeScript on a Node.js backend, and designed PostgreSQL schemas for catalogues, bidding and user management.",
      "Maintained Jest test suites and optimized GCP deployment workflows with CircleCI and Docker.",
    ],
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "GCP", "Jest"],
  },
  {
    period: "2022 — 2023",
    role: "Software Engineer",
    company: "OOTI",
    location: "Canada (Remote)",
    points: [
      "Contributed to the core of an ERP SaaS for architectural firm management.",
      "Built the project management dashboard and financial tracking modules with React, TypeScript and Node.js.",
    ],
    tags: ["React", "TypeScript", "Node.js"],
  },
  {
    period: "2020 — 2022",
    role: "Full Stack Developer",
    company: "Best Adapted Company Limited",
    location: "London, UK (Remote)",
    points: [
      "Engineered a property and room advertisement rental platform with React and RESTful backend services.",
      "Applied SEO techniques that significantly increased organic user acquisition.",
    ],
    tags: ["React", "REST APIs", "Jest", "SEO"],
  },
  {
    period: "2018 — 2020",
    role: "Software Developer",
    company: "Fundi Hub Company Limited",
    location: "Ghana",
    points: [
      "Architected enterprise-scale applications with React and Node.js/Express/Mongoose.",
      "Designed and deployed Loowatt, a React Native app driving data and revenue collection for Clean Team Ghana.",
    ],
    tags: ["React", "React Native", "Node.js", "MongoDB", "AWS"],
  },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  highlight?: string;
};

export const projects: Project[] = [
  {
    name: "Nale — AI Legal Research Assistant",
    description:
      "A RAG-powered legal research assistant that grounds LLM answers in relevant source material, helping legal professionals and law students research through natural-language queries.",
    tags: ["Python", "RAG", "LLMs", "Embeddings", "Vector Search"],
    highlight: "Used by small law firms & law students",
  },
  {
    name: "Production-Ready RAG Platform",
    description:
      "Document ingestion, hybrid retrieval (pgvector + full-text search), cross-encoder reranking and provider-independent LLM generation with citations, abstention and prompt-injection protections.",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "Redis", "Sentence Transformers", "Docker"],
  },
  {
    name: "EvalForge — LLM Evaluation Framework",
    description:
      "An extensible framework for evaluating LLM applications on correctness, faithfulness, relevance and tool use, plus latency, token and cost tracking and regression testing across prompt and model changes.",
    tags: ["Python", "LiteLLM", "Pytest", "LLM APIs"],
    href: "https://github.com/M-Brew/evalforge",
  },
  {
    name: "Mini Transformer",
    description:
      "A miniature transformer language model built from first principles: tokenization, positional encoding, multi-head self-attention, transformer blocks, training and inference.",
    tags: ["Python", "PyTorch", "Deep Learning"],
    href: "https://github.com/M-Brew/mini-transformer",
  },
];

export const education = {
  degree: "BSc. in Computer Engineering",
  school: "University of Ghana, Accra",
  year: "2017",
};
