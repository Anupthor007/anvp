
export const profile = {
  name: "Anup Thorat",
  title: "Gen AI Engineer | Machine Learning | Cloud & DevOps",
  email: "anupthorat060@gmail.com", 

  short_bio:
    "B.Tech graduate in Artificial Intelligence and Data Science, currently working as an IT Officer at HDFC Bank. Interested in AI engineering, DevOps, backend systems, and building reliable technology solutions. Exploring the intersection of intelligent applications, automation, and enterprise infrastructure.",

  long_bio: `I'm an Artificial Intelligence and Data Science graduate, currently working as an IT Officer at HDFC Bank.

My interests lie in AI engineering, backend development, DevOps, and understanding how large-scale enterprise systems work behind the scenes. I enjoy exploring how technology moves from an idea to a working application, whether it's building AI-powered tools, experimenting with LLMs and autonomous agents, or understanding the infrastructure that keeps applications running reliably.

I've worked on projects involving Generative AI, RAG pipelines, autonomous browser agents, and full-stack applications. I'm also continuously learning about Linux, cloud technologies, CI/CD, system design, and automation.

Currently focused on growing as an engineer, strengthening my technical foundations, and building things that solve real-world problems.

I believe the best way to learn technology is to build, experiment, break things, and understand why they work.`,

  skills: {
    programming: ["Python", "JavaScript", "SQL"],
    ai_ml: [
      "Machine Learning",
      "Natural Language Processing (NLP)",
      "Generative AI",
      "Prompt Engineering",
      "RAG (Retrieval-Augmented Generation)",
      "Embeddings",
    ],
    frameworks: ["Django", "Flask", "React.js", "LangChain"],
    tools: [
      "Git",
      "GitHub",
      "Postman",
      "Jupyter Notebook",
      "VS Code",
      "Power BI",
      "Excel",
    ],
  },

  projects: [
    {
      slug: "autonomous-browser-agent",
      name: "Autonomous Browser-Control AI Agent",
      description:
        "AI-powered automation system executing browser workflows using LLM reasoning. Built a modular agent that understands natural language instructions and translates them into precise browser actions.",
      tech_stack: ["Python", "LLM APIs", "Automation"],
      highlights: [
        "Step-by-step agent execution with LLM reasoning",
        "Handles multi-step browser workflows autonomously",
        "Modular and scalable architecture for easy extension",
      ],
      featured: true,
    },
    {
      slug: "rag-document-system",
      name: "RAG-based Document Interaction System",
      description:
        "Document querying system using embeddings and retrieval pipelines. Upload any document and ask questions — get accurate, context-aware answers grounded in the document.",
      tech_stack: ["Python", "LangChain", "Vector DB"],
      highlights: [
        "Chunking + embedding pipeline for large documents",
        "Context-aware retrieval with semantic search",
        "Significantly improved response accuracy over naive QA",
      ],
      featured: true,
    },
    {
      slug: "youtube-sentiment-analysis",
      name: "YouTube Comment Sentiment Analysis",
      description:
        "NLP system for sentiment analysis on large-scale YouTube comment datasets. Processes thousands of comments and surfaces audience sentiment insights.",
      tech_stack: ["Python", "NLP", "VADER"],
      highlights: [
        "Processes large comment datasets efficiently",
        "Multi-class sentiment classification",
        "Generates actionable insight reports",
      ],
      featured: true,
    },
    {
      slug: "retail-rating-app",
      name: "Retail Store Rating Web Application",
      description:
        "Full-stack web application with REST APIs and database integration for managing and displaying retail store ratings.",
      tech_stack: ["Django", "React", "PostgreSQL"],
      highlights: [
        "REST API development with Django backend",
        "React frontend with clean UI",
        "Relational database modeling with PostgreSQL",
      ],
      featured: false,
    },
  ],

  education: {
    degree: "B.Tech in AI & Data Science",
    institution: "Yashoda Technical Campus",
    duration: "2022 – 2026",
  },

  social_links: {
    github: "https://github.com/Anupthor007",
    linkedin: "https://linkedin.com/in/anup-thorat-44a079286",
  },
};

export type Project = (typeof profile.projects)[number];
export type Skills = typeof profile.skills;