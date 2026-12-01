/** HRD Center Advanced Course — current learning tracks. */
export type LearningTrack = {
  index: string;
  title: string;
  description: string;
  topics: string[];
  visual: "microservices" | "rag";
};

export const learningTracks: LearningTrack[] = [
  {
    index: "01",
    title: "Spring Boot Microservices",
    description:
      "Expanding my backend development knowledge by learning how to design and develop applications using Microservices Architecture with Spring Boot.",
    topics: [
      "Spring Boot Microservices",
      "Microservices Architecture",
      "Service-to-Service Communication",
      "API Gateway",
      "Service Discovery",
      "Distributed System Fundamentals",
      "Independent Services",
      "Backend System Design",
    ],
    visual: "microservices",
  },
  {
    index: "02",
    title: "Local LLM & RAG",
    description:
      "Exploring locally hosted Large Language Models and learning how to build AI-powered applications using Retrieval-Augmented Generation.",
    topics: [
      "Local LLM with Ollama",
      "Retrieval-Augmented Generation",
      "Document Processing",
      "Text Chunking",
      "Text Embeddings",
      "Vector Database",
      "Semantic Search",
      "Context Retrieval",
      "LLM Integration",
    ],
    visual: "rag",
  },
];

/** What the advanced course builds on — skills already used from the Basic Course. */
export const foundation = ["Spring Boot", "RESTful APIs", "PostgreSQL", "Docker"];
