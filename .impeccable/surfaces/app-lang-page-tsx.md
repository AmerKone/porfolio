---
version: 1
slug: "app-lang-page-tsx"
primary_target: "app/[lang]/page.tsx"
related_targets: ["app/[lang]/work/[slug]/page.tsx"]
---

# Surface brief: home (/) and case-study template (/work/[slug])

Mode: Experience (personal portfolio). Build path: code-led. Locked sketch: `.impeccable/mocks/decision/pneumatique.html`.

Audience: Paris recruiters and tech leads, 30-second skim from LinkedIn or a CV link, then one case study. Action: open a case study, then download the CV (cv-fr.pdf / cv-en.pdf, by language) or write. Proof: the agent graph, case-study architecture, trade-offs, evaluation. Missing numbers render as visible TODO stamps, never invented.

Constraints: Next.js App Router + TS + Tailwind, GSAP/ScrollTrigger, Lenis, Motion; copy in `content/site.ts`, case studies in MDX; FR default at `/`, EN at `/en`; WCAG AA, Lighthouse ≥ 95, no CLS; full reduced-motion fallback; no phone number.

Open: CACEIS start date, CV files, CESI paper title/link, real eval metrics, /about page (not in this scope).

## Direction contract

THESIS: An agent run is a pneumatique message: dropped off, routed bureau to bureau, stamped with the time at every hop, delivered with its sources. Refuses the centred hero with typewriter or terminal, and the card-grid portfolio.

OWN-WORLD: Petit-bleu card stock #CFDAE6 as the page ground, lighter form #E6EDF4 for cards, ink #13213A, muted #4D5D74, rules #9FB0C4, vermilion stamp #C8361F only for cancels, active state and arrival. Zilla Slab display, Schibsted Grotesk body, Courier Prime for time, numbers, metadata. Double-ruled tubes, round bureaux, rotated rectangular and circular date-stamps, ruled form lines, faint grain. No shadows-as-decoration, no gradients, no rounded card grid.

STORY: In one viewport the visitor sees how Ameur builds systems (the network working), who he is (AI Engineer, AI Agents & RAG at CACEIS), and two actions. They open one case study from the hover index, read architecture with a why for every tool, then download the CV or write.

FIRST VIEWPORT: Desktop 1440×900: thin ruled nav (A. Kaouane, numbered sections 01–07, FR·EN). Left ~two-thirds: the tube network at full height (User → Orchestrator LangGraph → RAG / SQL / MCP → Sourced answer), capsule in transit, red hop stamps with live Paris time, legend at foot. Right third: a petit-bleu card with the name at ~72px Zilla Slab, positioning line, role at CACEIS, availability, a round cancel stamp with live time/date, primary action "Télécharger le CV" (filled ink) and "Écrire". Mobile: card first, vertical tube below.

FORM: Pneumatique (Paris pneumatic post), my grounded candidate #1, presented as IMPECCABLE'S PICK and chosen over the rolled assignment (#3). seed:4269548821979a3a. Signature interaction: capsule travels the network (only loop on the site), bureaux react to cursor proximity, click/Enter on a bureau slides out a petit-bleu explanation card; stamps land with a press. Motion grammar: fast-accelerate / soft-arrive capsule easing, masked line reveal on headline (<1s), pinned dispatch header on case studies while its map assembles, parallax on case diagrams, cursor-following petit-bleu preview on the work index, magnetic primary buttons, card-slide route transition.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
