import { Binary, Bot, Database, FileText, MessageCircleQuestion, Scissors, Search } from "lucide-react";
import { DiagramNode as Node } from "./DiagramNode";

/**
 * Paths the travelling dots follow, in the order they play:
 * 1. indexing — documents → chunking → embeddings → vector DB
 * 2. asking   — question → retrieval → vector DB
 * 3. answering — matching context → local LLM
 */
const routes = [
  { d: "M64 43 H336 V141 H280", delay: 0 },
  { d: "M64 245 H200 V164", delay: 1.7 },
  { d: "M200 164 V245 H336", delay: 3.1 },
];

const CYCLE_S = 5;

/** A simplified, animated map of the RAG flow being learned — same visual language as the microservices map. */
export function RagPipeline() {
  return (
    <figure>
      <div className="dot-grid rounded-xl border border-ink-line p-3 sm:p-4">
        <svg viewBox="0 0 400 290" role="img" aria-labelledby="rag-map-title" className="h-auto w-full">
          <title id="rag-map-title">
            Documents are split into chunks, turned into embeddings and stored in a vector database. A question is
            matched against that database, and the retrieved context is passed to a local LLM that writes the answer.
          </title>

          <defs>
            <radialGradient id="rag-glow">
              <stop offset="0%" stopColor="var(--hue)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--hue)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="200" cy="141" rx="130" ry="60" fill="url(#rag-glow)" />

          {/* Row labels */}
          <g className="fill-ink-muted font-mono text-[8px] tracking-[0.14em] uppercase">
            <text x="8" y="12">1 · Index the knowledge</text>
            <text x="8" y="214">2 · Answer a question</text>
          </g>

          {/* Connectors */}
          <g fill="none" strokeWidth={1.2} className="stroke-(--hue)/55">
            {routes.map((r) => (
              <path key={r.d} d={r.d} className="flow-line" />
            ))}
          </g>

          {/* Data travelling along the routes */}
          {routes.map((r) => (
            <circle
              key={r.d}
              r={3}
              className="travel-dot fill-(--hue)"
              style={{ offsetPath: `path("${r.d}")`, animationDuration: `${CYCLE_S}s`, animationDelay: `${r.delay}s` }}
            />
          ))}

          <Node x={8} y={22} w={112} h={42} label="Documents" icon={FileText} />
          <Node x={144} y={22} w={112} h={42} label="Chunking" icon={Scissors} />
          <Node x={280} y={22} w={112} h={42} label="Embeddings" icon={Binary} />

          <Node x={120} y={118} w={160} h={46} label="Vector DB" icon={Database} tone="hub" />

          <Node x={8} y={224} w={112} h={42} label="Question" icon={MessageCircleQuestion} tone="quiet" />
          <Node x={144} y={224} w={112} h={42} label="Retrieval" icon={Search} />
          <Node x={280} y={224} w={112} h={42} label="Local LLM" icon={Bot} />
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] text-ink-muted">
        Documents in, grounded answers out — answers come from retrieved context.
      </figcaption>
    </figure>
  );
}
