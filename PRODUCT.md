# Product

<!-- impeccable:product-schema 1 -->

Source documents: `BRIEF.md` (repo root) is the detailed source of truth and wins over every other document, including the CV. This file records the durable product facts drawn from it plus the answers confirmed during init (2026-11-26).

## Platform

web

## Stack

Rebuild, replacing the current static HTML/CSS/JS site (`index.html`, `data/*.js`, `css/`, `js/`):

- Next.js (App Router) + TypeScript + Tailwind CSS. Motion for component animation, GSAP + ScrollTrigger for scroll, Lenis for smooth scroll.
- All copy in one typed file, `content/site.ts`, editable without touching components. Case studies written in MDX.
- Fonts self-hosted via `next/font`. Dynamic OG images.
- Hosting: **Vercel**, zero config. The domain `ameurkaouane.com` moves from GitHub Pages to Vercel; the GitHub Pages workflow (`.github/workflows/deploy.yml`) and `CNAME` are retired as part of the migration.

## Users

Recruiters and tech leads hiring AI / GenAI / ML Engineers and Data Scientists, mostly in Paris. They skim for about 30 seconds, then open one case study if something hooks them. They need to see three things: Ameur ships real systems, knows why each tool was picked, and measures results.

## Product Purpose

The personal portfolio of Ameur "Amer" Kaouane, AI & GenAI Engineer (LLM, RAG & agentic AI · Python / FastAPI · MLOps & CI/CD), based in Paris.

Success is a visitor who (1) opens a case study, then (2) downloads the CV or makes contact.

## Positioning

An engineer with 3+ years on generative AI systems in production who designs and industrialises them end to end: LangGraph multi-agent systems, MCP, hybrid and multimodal RAG with cited sources, evaluation datasets tracked in MLflow, and the FastAPI / Docker / Kubernetes / CI/CD around them. The claim the site has to prove is "I build agentic AI systems that answer with sources", backed by architecture, trade-offs and evaluation rather than adjectives.

**Current role:** AI Engineer · AI Agents & RAG at **CACEIS** (Paris), since November 2026. Shown in the hero and profile, and (since 2026-12-21, at the user's request) as the top entry of the experience timeline. The Key2China freelance entry is titled "Freelance", with Key2China named as the client.

**Availability:** not looking for a new role. Status line: "At CACEIS · open to talk". The /about page's "what I'm looking for" becomes "what I'm interested in".

## Operating Context

- Visitors arrive from LinkedIn, a CV link or a recruiter message, on desktop and on phones.
- The site is bilingual FR / EN with a toggle. **French is the default.** English is a natural translation, not word for word.
- Structure (from BRIEF.md): home with 01 Hero · 02 Selected work (3 case studies) · 03 Experience · 04 How I work · 05 Stack · 06 Also built · 07 Contact; `/work/[slug]` case-study pages (Context → Problem → Architecture → Key decisions & trade-offs → Evaluation & results → Stack → What I'd do next → next/prev); `/about`.

## Capabilities and Constraints

- Lighthouse ≥ 95 on all four categories, WCAG AA, fully keyboard navigable, no layout shift.
- Signature interaction: an interactive agent graph in the hero (User → LangGraph orchestrator → RAG agent / SQL agent / Tools (MCP) → Sourced answer), built in code, with a designed touch version and a static fallback for reduced motion.
- Full `prefers-reduced-motion` support. Nothing loops except the hero graph.
- **CV download:** two files, served by site language: `cv-fr.pdf` and `cv-en.pdf`. Ameur will supply both. Until then the button points at those paths as placeholders. Do **not** ship `~/Desktop/cv.pdf`: it is an outdated English CV that contradicts the brief (EFREI role, ITEXC dates and title, no Key2China).
- **Never publish the phone number.** Public links: email kaouaneamer26@gmail.com, github.com/AmerKone, linkedin.com/in/kaouaneameur.
- Key2China is a client: keep its data abstract.

## Brand Commitments

Binding constraints from BRIEF.md (recorded as given; the visual world itself is decided in new-work):

- Feel: hand-made by a designer-engineer with a point of view; editorial, precise, modern, dynamic; never templated or AI-generated looking.
- Typography constraint: one expressive display face, a clean grotesk body, a mono for labels and metadata. Never Inter, Poppins, Space Grotesk or Montserrat.
- Palette constraint: one neutral base (warm paper or deep ink) plus one sharp accent, used sparingly.
- Human details required: section numbering (01 / 02), mono metadata (year · role · stack), live Paris local time, availability status.
- Anti-references: centered hero + typewriter + "Hi, I'm Amer 👋"; purple/blue gradients, gradient text, aurora blobs, neon glow, glassmorphism; 3-column icon feature grids, emoji or sparkle icons, tech-logo badge walls, skill bars with percentages; default shadcn/Tailwind look with identical rounded-2xl cards; particle backgrounds, bouncing scroll arrows, stock 3D blobs.
- Voice: first person, engineer to engineer. Short sentences, concrete nouns, specific tools, real trade-offs. Every project says WHY each technology was chosen. No exclamation marks. Banned words: passionate, leverage, cutting-edge, innovative, seamless, robust, harness, unlock, empower, dive into, journey, "transforming ideas into reality", "crafting solutions".
- Existing assets: the AK mark (`logo/Primary mark — dark@2x.png`, favicons in `assets/`) and a portrait (`assets/portrait.jpg`). Whether they carry into the new world is a new-work decision.

## Evidence on Hand

All from BRIEF.md, which wins over the CV:

- **Experience timeline:** CACEIS, Paris, AI Engineer · AI Agents & RAG, Nov 2026 – present · Freelance (client Key2China), Amsterdam (remote), AI Engineer: Agentic AI, RAG & LLMs, Nov 2025 – Oct 2026 · EFREI, Paris, AI Engineer, Apr – Sep 2025 · CESI, Strasbourg, Data Scientist / Researcher, internship, Mar – Aug 2024 · ITEXC, Algiers, Backend Developer, full-time, Feb 2022 – Feb 2024.
- **Case study A:** Key2China agentic market-intelligence assistant (Mistral Small 3.1 on vLLM, LangGraph, MCP, SQL agent on read-only views, multimodal ingestion, Qdrant hybrid + rerank, MLflow evaluation, on-prem FastAPI/Docker, sole AI engineer in a team of 7).
- **Case study B:** EFREI text-to-3D multi-agent system (LangGraph, Pydantic shared state, bpy tools, Trimesh mesh validation, FastAPI/Docker).
- **Case study C:** Coachin, a voice AI fitness coach (personal; github.com/AmerKone/Coachin): Whisper, LLM agent with 10 tools, RAG on Pinecone, guardrails, 137 tests, Docker on AWS.
- **Also built:** MCP Agent; SentimentAI.
- **Hard numbers available:** 97% precision (CESI), 10 tools and 137 tests (Coachin), team of 7 (Key2China). CESI co-wrote a scientific paper published in English (title and link not on hand).
- **Absent, must not be fabricated:** evaluation scores for Key2China and EFREI, client names beyond those listed, testimonials, press. Where a number would help and none exists, write `[TODO: metric]`.
- Education: Engineering diploma in AI & Data, École Supérieure d'Informatique (ESI); Master "Réalité Virtuelle et Systèmes Intelligents", Université Paris-Saclay. Languages: French (fluent), English (fluent), Arabic (native). Background: Algiers → Paris.

## Product Principles

1. **Proof over adjectives.** Every claim is backed by an architecture, a trade-off or a measured result; missing numbers are marked TODO, never invented.
2. **Thirty seconds, then one case study.** The home page exists to earn one click into a case study, then a CV download or contact.
3. **Show the engineering in the interface.** The site demonstrates how systems are built (the agent graph, the architecture diagrams) instead of describing it.
4. **French first, both languages first-class.** Copy reads as if written in each language.
5. **Editable by its owner.** Content lives in `content/site.ts` and MDX so Ameur can change text without touching components.

## Accessibility & Inclusion

WCAG AA, full keyboard navigation, `prefers-reduced-motion` honored everywhere (static agent-graph fallback), no layout shift, Lighthouse accessibility ≥ 95.
