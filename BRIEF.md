# Portfolio brief: Ameur (Amer) Kaouane

Source of truth: `cv.pdf` in the repo root (written in French), together with this brief. Where they differ, **this brief wins**. Never invent metrics, clients, numbers or testimonials. Where a number would help and none is given, write `[TODO: metric]`.

## Surface
Brand surface: a personal portfolio, not an app.

## Who
Ameur "Amer" Kaouane, **AI & GenAI Engineer**: LLM, RAG & Agentic AI · Python / FastAPI · MLOps & CI/CD. Based in Paris, France.
I have 3+ years of experience on generative AI systems in production: LLM architectures, hybrid and multimodal RAG, and agentic AI (LangGraph multi-agent systems, MCP). I design and industrialise solutions end to end: FastAPI APIs, microservices, Docker, Kubernetes and CI/CD. I'm used to remote work and to collaborating with tech, data and product teams.
Education: Engineering diploma in AI & Data from École Supérieure d'Informatique (ESI), then a Master in "Réalité Virtuelle et Systèmes Intelligents" at Université Paris-Saclay.
Languages: French (fluent), English (fluent), Arabic (native).

## Audience
Recruiters and tech leads hiring AI / GenAI / ML Engineers and Data Scientists, mostly in Paris. They skim for 30 seconds, then open one case study if something hooks them. They need to see that I ship real systems, I know why I picked each tool, and I measure results.

## Goal
Get a recruiter or tech lead to (1) open a case study, (2) download my CV or contact me.

## Feel
Hand-made by a designer-engineer with a point of view. It should be editorial, precise, modern and dynamic, and it must never look templated or AI-generated. Think of a studio portfolio crossed with an engineering notebook.

## Anti-references (do not look like)
- the "centered hero + typewriter + 'Hi, I'm Amer 👋'" portfolio
- purple/blue gradients, gradient text, aurora blobs, neon glow, glassmorphism
- 3-column icon feature grids, emoji or sparkle icons, tech-logo badge walls, skill bars with percentages
- default shadcn/Tailwind look, everything rounded-2xl with identical padding
- particle backgrounds, bouncing "scroll down" arrows, stock 3D blobs

## Design intent
- One strong typographic idea: an expressive display face paired with a clean grotesk body and a mono for labels and metadata. Avoid Inter, Poppins, Space Grotesk and Montserrat.
- Restrained palette: one neutral base (warm paper OR deep ink) plus ONE sharp accent, used sparingly.
- Asymmetric editorial grid, deliberate whitespace, varied section rhythm, hairline rules, subtle grain.
- Human details: section numbering (01 / 02), mono metadata (year · role · stack), live Paris local time, an availability status.

## Signature interaction
An interactive **agent graph** in the hero, built in SVG or canvas in code. Nodes show how I build systems: User → LangGraph orchestrator → RAG agent / SQL agent / Tools (MCP) → Sourced answer. Messages travel along the edges like packets, nodes react to the cursor, and clicking a node reveals a one-line explanation. It must feel engineered, not decorative. It needs a designed mobile/touch version and a static fallback for reduced motion.

## Motion
Dynamic but purposeful:
- masked line-by-line headline reveal on load (< 1s)
- scroll-driven transitions with pinned case-study intros and parallax on project media
- a hover-index project list with a floating preview that follows the cursor on desktop and becomes cards on mobile
- magnetic buttons and smooth route transitions
- custom easing; nothing loops except the hero graph
- full `prefers-reduced-motion` support

## Voice & copy
Write in the first person, like an engineer talking to another engineer. Use short sentences, concrete nouns, specific tools and real trade-offs. Every project explains WHY each technology was chosen.
Banned words: passionate, leverage, cutting-edge, innovative, seamless, robust, harness, unlock, empower, dive into, journey, "transforming ideas into reality", "crafting solutions". No exclamation marks.
The site is bilingual FR / EN with a toggle. French is the default. The CV is in French; translate it naturally for EN rather than word for word.

## Tech constraints
- Next.js (App Router) + TypeScript + Tailwind CSS. Motion for components, GSAP + ScrollTrigger for scroll, Lenis for smooth scroll.
- All copy lives in one typed file, `content/site.ts`, so I can edit text without touching components. Case studies are written in MDX.
- Fonts self-hosted via next/font. Dynamic OG images. Deployable on Vercel with zero config.
- Lighthouse ≥ 95 on all four categories, WCAG AA, fully keyboard navigable, no layout shift.

## Structure
**/ (home)**
- 01 Hero: name, one-line positioning (e.g. "I build agentic AI systems that answer with sources."), Paris, availability, CV download + contact, agent graph
- 02 Selected work: 3 case studies as a hover index
- 03 Experience: editorial timeline (company, role, contract type, dates, 2 lines each) using the entries below
- 04 How I work: 3–4 principles with real examples, e.g. "Evaluate before you optimise: recall@k, MRR, faithfulness, all tracked in MLflow" and "Decouple agents from integrations with MCP"
- 05 Stack: grouped plain text in mono, using the groups below
- 06 Also built: a compact list
- 07 Contact: large-type email, GitHub, LinkedIn, CV, live Paris time

**/work/[slug]**: Context → Problem → Architecture (animated SVG diagram built in code) → Key decisions & trade-offs → Evaluation & results → Stack → What I'd do next → next/prev project.

**/about**: short and personal. Background (Algiers → Paris), engineering and VR/intelligent-systems education, languages, what I'm looking for.

## Experience (timeline)
| Dates | Role | Company | Type |
|---|---|---|---|
| Nov 2025 – Oct 2026 | AI Engineer: Agentic AI, RAG & LLMs | Key2China, Amsterdam (remote) | Freelance |
| Apr 2025 – Sep 2025 | AI Engineer | EFREI, Paris | |
| Mar 2024 – Aug 2024 | Data Scientist / Researcher | CESI, Strasbourg | Internship |
| Feb 2022 – Feb 2024 | Backend Developer | ITEXC, Algiers | Full-time |

- **Key2China:** LangGraph multi-agent system (multimodal RAG agent + SQL agent) producing sourced answers, with a self-hosted LLM, deployed on-premise. See case study A.
- **EFREI:** a LangGraph multi-agent system that generates 3D models from natural language, using Blender tools and automatic mesh validation. See case study B.
- **CESI:** predictive ML/DL models reaching 97% precision. Automated data pipelines (processing, feature engineering, quality control, retraining-cycle validation). Co-wrote and published a scientific paper in English. Stack: Python, Scikit-learn, TensorFlow.
- **ITEXC:** high-throughput RESTful APIs and microservices, full CI/CD pipelines, and containerised deployments on Docker and Kubernetes. Stack: Python, Flask, AWS, GCP, GitLab CI.

## Featured case studies
**A. Agentic market-intelligence assistant (Key2China, freelance).** Key2China is a consultancy that helps European companies enter the Chinese market. Keep client data abstract.
- A LangGraph orchestrator combines a multimodal RAG agent (complex documents: PDFs, scans, reports) and a SQL agent into sourced answers. The LLM is Mistral Small 3.1, self-hosted and served via vLLM.
- SQL agent: predefined parameterized queries, run with a read-only role on dedicated views and called as tools by the orchestrator. Tools are exposed through MCP servers so agents stay decoupled from their integrations.
- Multimodal ingestion: parsing, OCR, structure-based segmentation, vision-model extraction and Pydantic normalization. Qdrant hybrid search (dense + BM25) with reranking, citing sources down to page, table and figure.
- Prompt engineering: a system prompt per agent, tool routing, structured outputs and citation rules to limit hallucinations.
- A dedicated evaluation dataset (recall@k, MRR, faithfulness, exactness). Experiments are tracked in MLflow (parameters, metrics, prompt and model versions).
- Deployed on-premise as containerised FastAPI services (Docker), with GitHub Actions CI/CD, automated tests and monitoring.
- I was the only AI engineer in a multidisciplinary team of 7.
- Stack: Python, Mistral Small 3.1, vLLM, LangGraph, MCP, SQL, OCR, Pydantic, Qdrant, BM25, MLflow, FastAPI, Docker, GitHub Actions.

**B. Text-to-3D multi-agent system (EFREI).**
- LangGraph agents for planning, generation, validation and error correction turn a natural-language request into a 3D model.
- Shared state between agents uses a typed Pydantic schema: request, plan, geometric parameters, generated objects and validation errors. Each graph node reads and updates it to coordinate agents and drive correction loops.
- Agent tools: a library of Blender Python (bpy) functions exposed as tools (object creation and transformation, modifiers, model export), called with Pydantic-validated arguments.
- Automatic mesh checks with Trimesh (manifold, watertight, dimensions). Detected errors are fed back into the shared state to trigger correction.
- Served through a FastAPI API, containerised with Docker, versioned with Git/GitHub.
- Stack: Python, LangGraph, LangChain, OpenAI, Pydantic, Blender Python API (bpy), Trimesh, FastAPI, Docker.

**C. Coachin: voice AI fitness coach (personal).** Repo: github.com/AmerKone/Coachin
- A full-stack AI fitness coach with voice interaction (Whisper). An LLM agent calls 10 tools.
- RAG with LangChain, OpenAI and Pinecone. Guardrails: structured outputs plus an LLM safety classifier.
- 137 automated tests. CI/CD with Docker on AWS.
- Stack: FastAPI, Streamlit, PostgreSQL, Whisper, LangChain, OpenAI, Pinecone, Docker, AWS.

## Also built
- **MCP Agent:** a Model Context Protocol architecture that decouples LLM agents from their integrations. It uses dedicated MCP servers for external APIs, tools and vector databases, discovers capabilities dynamically and is reused across projects.
- **SentimentAI:** end-to-end multilingual sentiment analysis. Fine-tuned Hugging Face Transformers (BERT, mBERT), with a Python/FastAPI backend on Azure and a React frontend.

## Stack groups (section 05)
- **GenAI & LLMs:** Mistral, GPT, Llama, VLMs, RAG & multimodal RAG, prompt engineering, LangChain, LangGraph, CrewAI, MCP, Hugging Face, vLLM, OpenAI API, Ollama
- **ML / Deep Learning:** PyTorch, TensorFlow, Scikit-learn, NLP, Transformers, diffusion models (DDPM), time series
- **MLOps & Cloud:** MLflow, Temporal, Docker, Kubernetes, GitLab CI, GitHub Actions, AWS (SageMaker, Bedrock, EC2, EKS), Azure
- **APIs & Backend:** Python, FastAPI, Flask, REST, GraphQL, microservices
- **Data:** SQL, MongoDB, Qdrant, OpenSearch, FAISS, Pinecone, Spark, Hadoop, Pandas
- **Quality:** pytest, automated tests, code review, Git, Linux, Agile/Scrum

## Links
Email: kaouaneamer26@gmail.com · github.com/AmerKone · linkedin.com/in/kaouaneameur
Do not publish my phone number on the site.