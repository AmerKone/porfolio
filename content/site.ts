/* =====================================================================
   SITE CONTENT — every piece of copy on the site lives here.
   Each text is { fr, en }. French is the default language.
   Case-study narratives live in content/work/<slug>/<lang>.mdx.
   Never invent numbers: write "TODO" and the site shows a visible stamp.
   ===================================================================== */

export type Lang = "fr" | "en";
export type T = { fr: string; en: string };
export const LANGS: Lang[] = ["fr", "en"];

/* ---------- network maps (hero, case studies, previews) ---------- */

/** Where a node's name and caption sit around the bureau. */
export type LabelPos = "split" | "above" | "below" | "right" | "left" | "aboveLeft" | "aboveRight";

export type MapNode = {
  id: string;
  x: number;
  y: number;
  label: T;
  sub?: T;
  labelPos?: LabelPos;
  /** big = central bureau (orchestrator) or the terminus */
  big?: boolean;
  /** hero only: the word printed on the hop stamp, and the one-line explanation */
  hop?: T;
  explain?: T;
  /** hero only: the line this bureau prints on the trace receipt */
  note?: T;
  /** hero only: where the hop stamp lands, relative to the node */
  stamp?: [number, number];
  /** case studies: why this piece is there (rendered as a numbered call-out) */
  why?: T;
};

export type MapEdge = { from: string; to: string; axis?: "h" | "v" };

export type TubeMap = { w: number; h: number; axis: "h" | "v"; nodes: MapNode[]; edges: MapEdge[]; route?: string[] };

const heroNodes = {
  user: {
    note: { fr: "question reçue", en: "question received" },
    label: { fr: "Utilisateur", en: "User" },
    sub: { fr: "pose la question", en: "asks the question" },
    hop: { fr: "dépôt", en: "drop-off" },
    explain: {
      fr: "Une question métier en langage naturel. Elle entre dans le graphe avec le contexte de la session.",
      en: "A business question in plain language. It enters the graph with the session context.",
    },
  },
  orch: {
    note: { fr: "envoie à", en: "dispatches to" },
    label: { fr: "Orchestrateur", en: "Orchestrator" },
    sub: { fr: "LangGraph · bureau central", en: "LangGraph · central bureau" },
    hop: { fr: "routage", en: "routing" },
    explain: {
      fr: "LangGraph lit la question, choisit les agents à appeler, puis recoupe leurs résultats avant de répondre.",
      en: "LangGraph reads the question, picks the agents to call, then cross-checks their results before answering.",
    },
  },
  rag: {
    note: { fr: "recherche hybride, puis rerank", en: "hybrid search, then rerank" },
    label: { fr: "Agent RAG", en: "RAG agent" },
    sub: { fr: "Qdrant · dense + BM25", en: "Qdrant · dense + BM25" },
    hop: { fr: "recherche", en: "retrieval" },
    explain: {
      fr: "Recherche hybride dans Qdrant : vecteurs denses pour le sens, BM25 pour les termes exacts, puis reranking.",
      en: "Hybrid search in Qdrant: dense vectors for meaning, BM25 for exact terms, then a reranking pass.",
    },
  },
  sql: {
    note: { fr: "requête paramétrée, lecture seule", en: "parameterized query, read-only" },
    label: { fr: "Agent SQL", en: "SQL agent" },
    sub: { fr: "vues en lecture seule", en: "read-only views" },
    hop: { fr: "requête", en: "query" },
    explain: {
      fr: "Uniquement des requêtes paramétrées prédéfinies, sur des vues dédiées, avec un rôle en lecture seule.",
      en: "Only predefined parameterized queries, on dedicated views, under a read-only role.",
    },
  },
  mcp: {
    note: { fr: "outil appelé via MCP", en: "tool called over MCP" },
    label: { fr: "Outils MCP", en: "MCP tools" },
    sub: { fr: "serveurs découplés", en: "decoupled servers" },
    hop: { fr: "outil", en: "tool call" },
    explain: {
      fr: "Les outils sont servis par des serveurs MCP. L'agent ne dépend pas de l'intégration qu'il appelle.",
      en: "Tools are served by MCP servers. The agent never depends on the integration behind them.",
    },
  },
  ans: {
    note: { fr: "réponse citée : page, tableau, figure", en: "cited answer: page, table, figure" },
    label: { fr: "Réponse sourcée", en: "Sourced answer" },
    sub: { fr: "page · tableau · figure", en: "page · table · figure" },
    hop: { fr: "distribution", en: "delivery" },
    explain: {
      fr: "La réponse cite ses sources jusqu'à la page, au tableau ou à la figure. Sans source, elle ne sort pas.",
      en: "The answer cites its sources down to the page, table or figure. No source, no answer.",
    },
  },
} satisfies Record<string, Partial<MapNode>>;

type HeroId = keyof typeof heroNodes;
const node = (id: HeroId, x: number, y: number, extra: Partial<MapNode> = {}): MapNode => ({
  id,
  x,
  y,
  ...heroNodes[id],
  ...extra,
});

const heroEdges: MapEdge[] = [
  { from: "user", to: "orch" },
  { from: "orch", to: "rag" },
  { from: "orch", to: "sql" },
  { from: "orch", to: "mcp" },
  { from: "rag", to: "ans" },
  { from: "sql", to: "ans" },
  { from: "mcp", to: "ans" },
];

export const hero = {
  name: ["Ameur", "Kaouane"],
  positioning: {
    fr: "Je construis des systèmes d'IA agentique qui répondent avec leurs sources.",
    en: "I build agentic AI systems that answer with their sources.",
  },
  role: { fr: "AI Engineer · AI Agents & RAG", en: "AI Engineer · AI Agents & RAG" },
  company: { fr: "chez CACEIS, Paris", en: "at CACEIS, Paris" },
  status: { fr: "En poste · ouvert à l'échange", en: "At CACEIS · open to talk" },
  form: { fr: "Petit bleu · Paris", en: "Petit bleu · Paris" },
  since: { fr: "3+ ans en production", en: "3+ years in production" },
  cv: { fr: "Télécharger le CV", en: "Download my CV" },
  write: { fr: "M'écrire", en: "Write to me" },
  mapTitle: { fr: "Réseau", en: "Network" },
  mapCaption: {
    fr: "Le trajet d'une question jusqu'à la réponse sourcée. Cliquez sur une étape.",
    en: "How one question travels to a sourced answer. Click a step.",
  },
  legend: {
    tube: { fr: "tube : message entre agents", en: "tube: message between agents" },
    capsule: { fr: "capsule : requête en transit", en: "capsule: request in transit" },
    stamp: { fr: "cachet : heure de passage à Paris", en: "stamp: when each step ran, Paris time" },
  },
  close: { fr: "Fermer", en: "Close" },
  /** Each run the orchestrator fans out to these branches, in parallel. */
  fanouts: [
    ["rag", "sql"],
    ["rag"],
    ["sql", "mcp"],
    ["rag", "sql", "mcp"],
  ],
  receiptTitle: { fr: "Trace", en: "Trace" },
  desktop: {
    w: 1040,
    h: 700,
    axis: "h",
    edges: heroEdges,
    nodes: [
      node("user", 95, 350, { stamp: [-10, -112] }),
      node("orch", 320, 350, { big: true, labelPos: "aboveLeft", sub: { fr: "LangGraph", en: "LangGraph" }, stamp: [0, -132] }),
      node("rag", 590, 160, { labelPos: "above", stamp: [175, -40] }),
      node("sql", 590, 350, { stamp: [118, -64] }),
      node("mcp", 590, 540, { labelPos: "below", stamp: [150, 62] }),
      node("ans", 870, 350, { big: true, labelPos: "aboveRight", stamp: [-10, -132] }),
    ],
  } satisfies TubeMap,
  /** Phones: the branches get short names and the stamps move to the caption. */
  mobile: {
    w: 360,
    h: 660,
    axis: "v",
    edges: heroEdges,
    nodes: [
      node("user", 180, 50, { labelPos: "right" }),
      node("orch", 180, 200, { labelPos: "left", big: true, sub: { fr: "LangGraph", en: "LangGraph" } }),
      node("rag", 40, 380, { labelPos: "right", label: { fr: "RAG", en: "RAG" }, sub: undefined }),
      node("sql", 160, 380, { labelPos: "right", label: { fr: "SQL", en: "SQL" }, sub: undefined }),
      node("mcp", 280, 380, { labelPos: "right", label: { fr: "MCP", en: "MCP" }, sub: undefined }),
      node("ans", 180, 560, { labelPos: "below", big: true }),
    ],
  } satisfies TubeMap,
};

/* ---------- navigation ---------- */

export const sections = [
  { n: "01", id: "accueil", label: { fr: "Accueil", en: "Home" } },
  { n: "02", id: "travaux", label: { fr: "Travaux", en: "Work" } },
  { n: "03", id: "parcours", label: { fr: "Parcours", en: "Experience" } },
  { n: "04", id: "methode", label: { fr: "Méthode", en: "How I work" } },
  { n: "05", id: "stack", label: { fr: "Stack", en: "Stack" } },
  { n: "06", id: "aussi", label: { fr: "Aussi construit", en: "Also built" } },
  { n: "07", id: "contact", label: { fr: "Contact", en: "Contact" } },
] as const;

export const ui = {
  brand: "A. Kaouane",
  skip: { fr: "Aller au contenu", en: "Skip to content" },
  langLabel: { fr: "Langue", en: "Language" },
  keysHint: { fr: "Touches 1 à 7 : aller à une section", en: "Keys 1 to 7: jump to a section" },
  parisTime: { fr: "Heure à Paris", en: "Paris time" },
  updated: { fr: "Mis à jour le 21 décembre 2026", en: "Updated 21 December 2026" },
  signed: { fr: "Ameur Kaouane, AI Engineer, Paris", en: "Ameur Kaouane, AI Engineer, Paris" },
  todo: { fr: "À compléter", en: "To fill in" },
  readCase: { fr: "Lire l'étude", en: "Read the case study" },
  back: { fr: "Tous les travaux", en: "All work" },
  prev: { fr: "Étude précédente", en: "Previous case study" },
  next: { fr: "Étude suivante", en: "Next case study" },
  route: { fr: "Itinéraire", en: "Route" },
  whyTitle: { fr: "Pourquoi chaque pièce est là", en: "Why each piece is there" },
  mapAria: { fr: "Schéma d'architecture", en: "Architecture diagram" },
  swipe: { fr: "Faites glisser", en: "Swipe" },
};

/* ---------- 02 selected work ---------- */

export type Case = {
  slug: string;
  n: string;
  title: T;
  short: T;
  period: T;
  year: string;
  role: T;
  contract: T;
  where: T;
  stack: string[];
  summary: T;
  map: TubeMap;
};

export const work = {
  title: { fr: "Travaux sélectionnés", en: "Selected work" },
  intro: {
    fr: "Trois systèmes, de la question à la réponse. Chaque étude montre l'architecture, les choix, et comment je les évalue.",
    en: "Three systems, from question to answer. Each case study shows the architecture, the choices, and how I evaluate them.",
  },
  cases: [
    {
      slug: "key2china",
      n: "001",
      title: { fr: "Assistant d'intelligence marché", en: "Market-intelligence assistant" },
      short: { fr: "Multi-agents · RAG multimodal · SQL", en: "Multi-agent · multimodal RAG · SQL" },
      period: { fr: "nov. 2025 – oct. 2026", en: "Nov 2025 – Oct 2026" },
      year: "2025–26",
      role: { fr: "Seul AI Engineer, équipe de 7", en: "Sole AI engineer, team of 7" },
      contract: { fr: "Freelance · à distance", en: "Freelance · remote" },
      where: { fr: "Key2China, Amsterdam", en: "Key2China, Amsterdam" },
      stack: ["LangGraph", "Mistral Small 3.1", "vLLM", "MCP", "Qdrant", "BM25", "MLflow", "FastAPI", "Docker"],
      summary: {
        fr: "Un orchestrateur LangGraph combine un agent RAG multimodal et un agent SQL en réponses sourcées. LLM auto-hébergé, déployé on-premise.",
        en: "A LangGraph orchestrator combines a multimodal RAG agent and a SQL agent into sourced answers. Self-hosted LLM, deployed on-premise.",
      },
      map: {
        w: 1000,
        h: 520,
        axis: "h",
        route: ["q", "orch", "rag", "ans"],
        nodes: [
          {
            id: "docs", x: 100, y: 90,
            label: { fr: "Documents", en: "Documents" },
            sub: { fr: "PDF, scans, rapports", en: "PDFs, scans, reports" },
          },
          {
            id: "ing", x: 310, y: 90,
            label: { fr: "Ingestion", en: "Ingestion" },
            sub: { fr: "OCR · segmentation · VLM", en: "OCR · segmentation · VLM" },
            why: {
              fr: "Les documents mélangent texte, scans et tableaux. OCR, segmentation par structure et extraction par modèle de vision, puis normalisation Pydantic : un seul format en sortie, quel que soit l'entrée.",
              en: "The documents mix text, scans and tables. OCR, structure-based segmentation and vision-model extraction, then Pydantic normalization: one output format whatever the input.",
            },
          },
          {
            id: "idx", x: 570, y: 90, labelPos: "above",
            label: { fr: "Index Qdrant", en: "Qdrant index" },
            sub: { fr: "dense + BM25", en: "dense + BM25" },
            why: {
              fr: "Les vecteurs denses ratent les codes produits et les noms propres. BM25 les attrape. La recherche hybride garde les deux, le reranking trie.",
              en: "Dense vectors miss product codes and proper names. BM25 catches them. Hybrid search keeps both, and the reranker sorts them.",
            },
          },
          {
            id: "q", x: 100, y: 360,
            label: { fr: "Question", en: "Question" },
            sub: { fr: "langage naturel", en: "plain language" },
          },
          {
            id: "orch", x: 310, y: 360, big: true, labelPos: "aboveLeft",
            label: { fr: "Orchestrateur", en: "Orchestrator" },
            sub: { fr: "Mistral Small 3.1", en: "Mistral Small 3.1" },
            why: {
              fr: "Mistral Small 3.1 auto-hébergé et servi par vLLM : les données du client ne quittent pas son infrastructure.",
              en: "Mistral Small 3.1, self-hosted and served by vLLM: client data never leaves its infrastructure.",
            },
          },
          {
            id: "rag", x: 570, y: 270, labelPos: "below",
            label: { fr: "Agent RAG", en: "RAG agent" },
            sub: { fr: "hybride + rerank", en: "hybrid + rerank" },
          },
          {
            id: "sql", x: 570, y: 450, labelPos: "below",
            label: { fr: "Agent SQL", en: "SQL agent" },
            sub: { fr: "via serveurs MCP", en: "via MCP servers" },
            why: {
              fr: "Requêtes paramétrées prédéfinies, rôle en lecture seule, vues dédiées, exposées comme outils MCP. Le modèle choisit une requête, il ne l'écrit pas.",
              en: "Predefined parameterized queries, read-only role, dedicated views, exposed as MCP tools. The model picks a query; it never writes one.",
            },
          },
          {
            id: "ans", x: 860, y: 360, big: true,
            label: { fr: "Réponse citée", en: "Cited answer" },
            sub: { fr: "page · tableau · figure", en: "page · table · figure" },
            why: {
              fr: "Règles de citation dans chaque prompt système et sorties structurées : une affirmation sans source ne passe pas.",
              en: "Citation rules in every system prompt, plus structured outputs: a claim without a source does not get through.",
            },
          },
        ],
        edges: [
          { from: "docs", to: "ing" },
          { from: "ing", to: "idx" },
          { from: "idx", to: "rag", axis: "v" },
          { from: "q", to: "orch" },
          { from: "orch", to: "rag" },
          { from: "orch", to: "sql" },
          { from: "rag", to: "ans" },
          { from: "sql", to: "ans" },
        ],
      },
    },
    {
      slug: "text-to-3d",
      n: "002",
      title: { fr: "Text-to-3D multi-agents", en: "Text-to-3D multi-agent system" },
      short: { fr: "LangGraph · Blender · validation de maillage", en: "LangGraph · Blender · mesh validation" },
      period: { fr: "avr. – sept. 2025", en: "Apr – Sep 2025" },
      year: "2025",
      role: { fr: "AI Engineer", en: "AI Engineer" },
      contract: { fr: "EFREI", en: "EFREI" },
      where: { fr: "EFREI, Paris", en: "EFREI, Paris" },
      stack: ["LangGraph", "LangChain", "OpenAI", "Pydantic", "Blender bpy", "Trimesh", "FastAPI", "Docker"],
      summary: {
        fr: "Des agents LangGraph planifient, génèrent, valident et corrigent un modèle 3D décrit en langage naturel, avec des outils Blender.",
        en: "LangGraph agents plan, generate, validate and correct a 3D model described in plain language, using Blender tools.",
      },
      map: {
        w: 1000,
        h: 470,
        axis: "h",
        route: ["req", "plan", "gen", "val", "out"],
        nodes: [
          {
            id: "req", x: 70, y: 200,
            label: { fr: "Requête", en: "Request" },
            sub: { fr: "langage naturel", en: "plain language" },
          },
          {
            id: "plan", x: 280, y: 200,
            label: { fr: "Planificateur", en: "Planner" },
            sub: { fr: "plan + paramètres", en: "plan + parameters" },
            why: {
              fr: "Un état partagé typé en Pydantic : requête, plan, paramètres géométriques, objets générés, erreurs. Chaque nœud du graphe le lit et le met à jour.",
              en: "A typed Pydantic shared state: request, plan, geometric parameters, generated objects, errors. Every graph node reads and updates it.",
            },
          },
          {
            id: "gen", x: 500, y: 200, big: true, labelPos: "above",
            label: { fr: "Générateur", en: "Generator" },
            sub: { fr: "outils bpy", en: "bpy tools" },
            why: {
              fr: "Une bibliothèque de fonctions Blender Python exposées comme outils, avec des arguments validés par Pydantic. Le modèle n'écrit pas de script libre.",
              en: "A library of Blender Python functions exposed as tools, with Pydantic-validated arguments. The model never writes free-form scripts.",
            },
          },
          {
            id: "val", x: 720, y: 200, labelPos: "above",
            label: { fr: "Validateur", en: "Validator" },
            sub: { fr: "Trimesh", en: "Trimesh" },
            why: {
              fr: "Trimesh vérifie que le maillage est manifold, étanche et aux bonnes cotes. Un contrôle déterministe, pas un avis du modèle.",
              en: "Trimesh checks that the mesh is manifold, watertight and to size. A deterministic check, not the model's opinion.",
            },
          },
          {
            id: "out", x: 920, y: 200,
            label: { fr: "Modèle 3D", en: "3D model" },
            sub: { fr: "export", en: "export" },
          },
          {
            id: "fix", x: 610, y: 400, labelPos: "below",
            label: { fr: "Correcteur", en: "Corrector" },
            sub: { fr: "relit les erreurs", en: "reads the errors" },
            why: {
              fr: "Les erreurs détectées retournent dans l'état partagé et relancent la génération. La boucle s'arrête quand le maillage passe.",
              en: "Detected errors go back into the shared state and trigger another generation. The loop stops when the mesh passes.",
            },
          },
        ],
        edges: [
          { from: "req", to: "plan" },
          { from: "plan", to: "gen" },
          { from: "gen", to: "val" },
          { from: "val", to: "out" },
          { from: "val", to: "fix", axis: "v" },
          { from: "fix", to: "gen", axis: "v" },
        ],
      },
    },
    {
      slug: "coachin",
      n: "003",
      title: { fr: "Coachin, coach fitness vocal", en: "Coachin, a voice fitness coach" },
      short: { fr: "Agent à 10 outils · RAG · garde-fous", en: "10-tool agent · RAG · guardrails" },
      period: { fr: "Projet personnel", en: "Personal project" },
      year: "Perso",
      role: { fr: "Conception et développement", en: "Design and build" },
      contract: { fr: "Projet personnel", en: "Personal project" },
      where: { fr: "github.com/AmerKone/Coachin", en: "github.com/AmerKone/Coachin" },
      stack: ["FastAPI", "Streamlit", "PostgreSQL", "Whisper", "LangChain", "OpenAI", "Pinecone", "Docker", "AWS"],
      summary: {
        fr: "Un coach fitness à qui l'on parle. Whisper transcrit, un agent appelle 10 outils, le RAG s'appuie sur Pinecone, des garde-fous filtrent.",
        en: "A fitness coach you talk to. Whisper transcribes, an agent calls 10 tools, RAG runs on Pinecone, guardrails filter.",
      },
      map: {
        w: 1000,
        h: 470,
        axis: "h",
        route: ["voice", "api", "agent", "guard", "ans"],
        nodes: [
          {
            id: "voice", x: 70, y: 235,
            label: { fr: "Voix", en: "Voice" },
            sub: { fr: "Whisper", en: "Whisper" },
            why: {
              fr: "On parle à un coach entre deux séries, on ne tape pas. Whisper transcrit avant que l'agent ne lise.",
              en: "You talk to a coach between sets; you don't type. Whisper transcribes before the agent reads.",
            },
          },
          {
            id: "api", x: 270, y: 235,
            label: { fr: "API FastAPI", en: "FastAPI API" },
            sub: { fr: "Streamlit en façade", en: "Streamlit front" },
          },
          {
            id: "agent", x: 490, y: 235, big: true,
            label: { fr: "Agent coach", en: "Coach agent" },
            sub: { fr: "LLM · 10 outils", en: "LLM · 10 tools" },
            why: {
              fr: "Un agent LLM qui appelle 10 outils : il lit et écrit le profil et les séances au lieu de les deviner.",
              en: "An LLM agent calling 10 tools: it reads and writes the profile and sessions instead of guessing them.",
            },
          },
          {
            id: "pg", x: 720, y: 85, labelPos: "above",
            label: { fr: "PostgreSQL", en: "PostgreSQL" },
            sub: { fr: "profil, séances", en: "profile, sessions" },
          },
          {
            id: "rag", x: 720, y: 235,
            label: { fr: "RAG", en: "RAG" },
            sub: { fr: "LangChain · Pinecone", en: "LangChain · Pinecone" },
            why: {
              fr: "Les conseils viennent d'un corpus indexé dans Pinecone, pas de la mémoire du modèle.",
              en: "Advice comes from a corpus indexed in Pinecone, not from the model's memory.",
            },
          },
          {
            id: "guard", x: 720, y: 385, labelPos: "below",
            label: { fr: "Garde-fous", en: "Guardrails" },
            sub: { fr: "sorties structurées + classifieur", en: "structured outputs + classifier" },
            why: {
              fr: "Sorties structurées et un classifieur de sécurité LLM : un conseil risqué est arrêté avant d'être prononcé.",
              en: "Structured outputs plus an LLM safety classifier: risky advice is stopped before it is spoken.",
            },
          },
          {
            id: "ans", x: 925, y: 235, big: true,
            label: { fr: "Réponse", en: "Reply" },
            sub: { fr: "texte et voix", en: "text and voice" },
          },
        ],
        edges: [
          { from: "voice", to: "api" },
          { from: "api", to: "agent" },
          { from: "agent", to: "pg" },
          { from: "agent", to: "rag" },
          { from: "agent", to: "guard" },
          { from: "guard", to: "ans" },
        ],
      },
    },
  ] as Case[],
};

/* ---------- 03 experience ---------- */

export const experience = {
  title: { fr: "Parcours", en: "Experience" },
  intro: {
    fr: "Cinq postes, du plus récent au plus ancien. Du backend à l'IA agentique.",
    en: "Five roles, newest first. From backend to agentic AI.",
  },
  items: [
    {
      dates: { fr: "nov. 2026 – aujourd'hui", en: "Nov 2026 – present" },
      company: "CACEIS",
      where: { fr: "Paris", en: "Paris" },
      role: { fr: "AI Engineer · AI Agents & RAG", en: "AI Engineer · AI Agents & RAG" },
      type: { fr: "", en: "" },
      text: {
        fr: "Conception d'agents IA et de systèmes RAG.",
        en: "Building AI agents and RAG systems.",
      },
    },
    {
      dates: { fr: "nov. 2025 – oct. 2026", en: "Nov 2025 – Oct 2026" },
      company: "Freelance",
      where: { fr: "Amsterdam, à distance", en: "Amsterdam, remote" },
      role: { fr: "AI Engineer : IA agentique, RAG & LLM", en: "AI Engineer: Agentic AI, RAG & LLMs" },
      type: { fr: "Client : Key2China", en: "Client: Key2China" },
      text: {
        fr: "Système multi-agents LangGraph : un agent RAG multimodal et un agent SQL produisent des réponses sourcées. LLM auto-hébergé, déployé on-premise.",
        en: "LangGraph multi-agent system: a multimodal RAG agent and a SQL agent produce sourced answers. Self-hosted LLM, deployed on-premise.",
      },
      slug: "key2china",
    },
    {
      dates: { fr: "avr. – sept. 2025", en: "Apr – Sep 2025" },
      company: "EFREI",
      where: { fr: "Paris", en: "Paris" },
      role: { fr: "AI Engineer", en: "AI Engineer" },
      type: { fr: "", en: "" },
      text: {
        fr: "Système multi-agents LangGraph qui génère des modèles 3D à partir du langage naturel, avec des outils Blender et une validation automatique du maillage.",
        en: "LangGraph multi-agent system that generates 3D models from plain language, with Blender tools and automatic mesh validation.",
      },
      slug: "text-to-3d",
    },
    {
      dates: { fr: "mars – août 2024", en: "Mar – Aug 2024" },
      company: "CESI",
      where: { fr: "Strasbourg", en: "Strasbourg" },
      role: { fr: "Data Scientist / Chercheur", en: "Data Scientist / Researcher" },
      type: { fr: "Stage", en: "Internship" },
      text: {
        fr: "Modèles prédictifs ML/DL à 97 % de précision, pipelines de données automatisés jusqu'à la validation des cycles de réentraînement. Co-auteur d'un article scientifique publié en anglais. Python, Scikit-learn, TensorFlow.",
        en: "Predictive ML/DL models at 97% precision, automated data pipelines through to retraining-cycle validation. Co-wrote a scientific paper published in English. Python, Scikit-learn, TensorFlow.",
      },
    },
    {
      dates: { fr: "févr. 2022 – févr. 2024", en: "Feb 2022 – Feb 2024" },
      company: "ITEXC",
      where: { fr: "Alger", en: "Algiers" },
      role: { fr: "Développeur backend", en: "Backend Developer" },
      type: { fr: "Temps plein", en: "Full-time" },
      text: {
        fr: "API REST et microservices à fort débit, pipelines CI/CD complets, déploiements conteneurisés sur Docker et Kubernetes. Python, Flask, AWS, GCP, GitLab CI.",
        en: "High-throughput REST APIs and microservices, full CI/CD pipelines, containerised deployments on Docker and Kubernetes. Python, Flask, AWS, GCP, GitLab CI.",
      },
    },
  ],
};

/* ---------- 04 how I work ---------- */

export const principles = {
  title: { fr: "Méthode", en: "How I work" },
  items: [
    {
      ref: "key2china",
      title: { fr: "Évaluer avant d'optimiser", en: "Evaluate before you optimise" },
      text: {
        fr: "Je construis le jeu d'évaluation avant de toucher au prompt. Sans mesure, un changement de prompt est une opinion.",
        en: "I build the evaluation set before I touch the prompt. Without a measurement, a prompt change is an opinion.",
      },
      example: {
        fr: "Key2China : recall@k, MRR, fidélité, exactitude, suivis dans MLflow avec chaque version de prompt et de modèle.",
        en: "Key2China: recall@k, MRR, faithfulness, exactness, tracked in MLflow with every prompt and model version.",
      },
    },
    {
      title: { fr: "Découpler les agents de leurs intégrations", en: "Decouple agents from their integrations" },
      text: {
        fr: "Les outils passent par des serveurs MCP. On change une base ou une API sans toucher au graphe.",
        en: "Tools go through MCP servers. You swap a database or an API without touching the graph.",
      },
      example: {
        fr: "MCP Agent : des serveurs dédiés pour les API, les outils et les bases vectorielles, réutilisés d'un projet à l'autre.",
        en: "MCP Agent: dedicated servers for APIs, tools and vector databases, reused from one project to the next.",
      },
    },
    {
      ref: "key2china",
      title: { fr: "Pas de source, pas de réponse", en: "No source, no answer" },
      text: {
        fr: "Une réponse cite la page, le tableau ou la figure d'où elle vient. Les règles de citation vivent dans le prompt système et dans le schéma de sortie.",
        en: "An answer cites the page, table or figure it comes from. Citation rules live in the system prompt and in the output schema.",
      },
      example: {
        fr: "Key2China : sorties structurées avec citations, vérifiées avant d'être renvoyées.",
        en: "Key2China: structured outputs with citations, checked before they are returned.",
      },
    },
    {
      ref: "text-to-3d",
      title: { fr: "Le modèle choisit, il n'écrit pas", en: "The model picks; it doesn't write" },
      text: {
        fr: "Quand un agent touche à des données ou à un logiciel, il appelle des fonctions bornées. Moins de liberté, beaucoup moins de surprises.",
        en: "When an agent touches data or software, it calls bounded functions. Less freedom, far fewer surprises.",
      },
      example: {
        fr: "Agent SQL en lecture seule sur des vues dédiées ; outils Blender aux arguments validés par Pydantic.",
        en: "A read-only SQL agent on dedicated views; Blender tools with Pydantic-validated arguments.",
      },
    },
  ],
};

/* ---------- 05 stack ---------- */

export const stack = {
  title: { fr: "Stack", en: "Stack" },
  groups: [
    {
      name: { fr: "GenAI & LLM", en: "GenAI & LLMs" },
      items: {
        fr: "Mistral, GPT, Llama, VLM, RAG et RAG multimodal, prompt engineering, LangChain, LangGraph, CrewAI, MCP, Hugging Face, vLLM, OpenAI API, Ollama",
        en: "Mistral, GPT, Llama, VLMs, RAG and multimodal RAG, prompt engineering, LangChain, LangGraph, CrewAI, MCP, Hugging Face, vLLM, OpenAI API, Ollama",
      },
    },
    {
      name: { fr: "ML / Deep Learning", en: "ML / Deep Learning" },
      items: {
        fr: "PyTorch, TensorFlow, Scikit-learn, NLP, Transformers, modèles de diffusion (DDPM), séries temporelles",
        en: "PyTorch, TensorFlow, Scikit-learn, NLP, Transformers, diffusion models (DDPM), time series",
      },
    },
    {
      name: { fr: "MLOps & Cloud", en: "MLOps & Cloud" },
      items: "MLflow, Temporal, Docker, Kubernetes, GitLab CI, GitHub Actions, AWS (SageMaker, Bedrock, EC2, EKS), Azure",
    },
    { name: { fr: "API & Backend", en: "APIs & Backend" }, items: "Python, FastAPI, Flask, REST, GraphQL, microservices" },
    { name: { fr: "Données", en: "Data" }, items: "SQL, MongoDB, Qdrant, OpenSearch, FAISS, Pinecone, Spark, Hadoop, Pandas" },
    {
      name: { fr: "Qualité", en: "Quality" },
      items: { fr: "pytest, tests automatisés, code review, Git, Linux, Agile/Scrum", en: "pytest, automated tests, code review, Git, Linux, Agile/Scrum" },
    },
  ],
};

/* ---------- 06 also built ---------- */

export const also = {
  title: { fr: "Aussi construit", en: "Also built" },
  items: [
    {
      name: "MCP Agent",
      text: {
        fr: "Une architecture Model Context Protocol qui découple les agents LLM de leurs intégrations : serveurs MCP dédiés pour les API, les outils et les bases vectorielles, découverte dynamique des capacités.",
        en: "A Model Context Protocol architecture that decouples LLM agents from their integrations: dedicated MCP servers for APIs, tools and vector databases, with dynamic capability discovery.",
      },
      stack: "Python · MCP · LLM agents",
    },
    {
      name: "SentimentAI",
      text: {
        fr: "Analyse de sentiment multilingue de bout en bout : Transformers Hugging Face affinés (BERT, mBERT), backend Python/FastAPI sur Azure, frontend React.",
        en: "End-to-end multilingual sentiment analysis: fine-tuned Hugging Face Transformers (BERT, mBERT), a Python/FastAPI backend on Azure and a React frontend.",
      },
      stack: "BERT · mBERT · FastAPI · Azure · React",
    },
  ],
};

/* ---------- 07 contact ---------- */

export const contact = {
  title: { fr: "Écrivez-moi.", en: "Write to me." },
  text: {
    fr: "Je suis en poste chez CACEIS. Je reste ouvert à l'échange : un problème d'agents ou de RAG, une question sur un de ces projets, un café à Paris.",
    en: "I work at CACEIS. I'm still happy to talk: an agents or RAG problem, a question about one of these projects, a coffee in Paris.",
  },
  email: "kaouaneamer26@gmail.com",
  links: [
    { label: { fr: "GitHub", en: "GitHub" }, value: "github.com/AmerKone", href: "https://github.com/AmerKone" },
    { label: { fr: "LinkedIn", en: "LinkedIn" }, value: "linkedin.com/in/kaouaneameur", href: "https://www.linkedin.com/in/kaouaneameur" },
  ],
  to: { fr: "Destinataire", en: "To" },
  cvLabel: { fr: "CV", en: "CV" },
  cvValue: { fr: "PDF, en français", en: "PDF, in English" },
  /** one label for the CV everywhere while public/cv-<lang>.pdf is missing */
  cvAsk: { fr: "CV sur demande", en: "CV on request" },
  cvSubject: { fr: "Demande de CV", en: "CV request" },
};

export const cvHref: Record<Lang, string> = { fr: "/cv-fr.pdf", en: "/cv-en.pdf" };

export const meta = {
  title: { fr: "Ameur Kaouane · AI Engineer, agents et RAG", en: "Ameur Kaouane · AI Engineer, agents and RAG" },
  description: {
    fr: "AI Engineer à Paris. Je construis des systèmes d'IA agentique qui répondent avec leurs sources : LangGraph, MCP, RAG hybride, évaluation, FastAPI.",
    en: "AI Engineer in Paris. I build agentic AI systems that answer with their sources: LangGraph, MCP, hybrid RAG, evaluation, FastAPI.",
  },
  url: "https://ameurkaouane.com",
};
