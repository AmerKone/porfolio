# ameurkaouane.com

Personal portfolio of Ameur Kaouane, AI Engineer (agents and RAG), Paris.
Next.js (App Router) + TypeScript + Tailwind CSS, Motion, GSAP + ScrollTrigger, Lenis. Deploys to Vercel with zero config.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Edit the content

| What | Where |
|---|---|
| Every piece of copy on the home page (FR and EN), the hero network, the case-study maps and call-outs | `content/site.ts` |
| Case-study text | `content/work/<slug>/fr.mdx` and `en.mdx` |
| Your CVs | add `public/cv-fr.pdf` and `public/cv-en.pdf` |

- French lives at `/`, English at `/en`. Every text in `site.ts` is `{ fr, en }`.
- In MDX, `<Architecture />` draws that case's network with its numbered call-outs; `<Metrics rows={[...]} />` is the evaluation table; `<WhyTable items={[...]} />` is the stack table.
- **Never invent a number.** Write `"TODO"` as a value and the site shows a red "À compléter" stamp instead.
- Section headings (`## ...`) in a case study become the numbered stops of its route; keys 1 to 7 jump to them.

## Structure

```
app/[lang]/page.tsx               home (01 to 07)
app/[lang]/work/[slug]/page.tsx   case-study template
app/[lang]/**/opengraph-image.tsx dynamic OG images
components/                       HeroNetwork (signature graph), CaseHeader, Architecture, WorkIndex, Nav, ...
content/                          all copy
```

## Deploy

Import the repository in Vercel, then point `ameurkaouane.com` at the Vercel project (Domains settings). The old GitHub Pages workflow and `CNAME` were removed in the rebuild.
