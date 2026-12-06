# Saida Sandibekova — Personal Website (TSIS #01, Software Engineering)

Multilingual (Kazakh · Russian · English · Turkish) single-page portfolio built with a vibe-coding workflow.

- **Live (InfinityFree, HTTPS):** see `04_Demo.txt`
- **Mirror (Bolt hosting):** https://saida-sandibekova-po-8xa2.bolt.host/
- **Vibe-coding platform:** Bolt.new (template `bolt-vite-react-ts`); review & release engineering with Claude Code.

## Stack
React 18 + TypeScript · Vite 7 · Tailwind CSS 3 · lucide-react icons. No backend, no database, no cookies.

## Commands
```bash
npm install        # install dependencies
npm run dev        # local dev server
npm run typecheck  # TypeScript check
npm run lint       # ESLint
npm run build      # production build -> dist/
npm run preview    # serve dist/ locally
```

## Structure
```
index.html                 page shell, UTF-8, default lang="kk"
public/                    photos, certificate PDFs, .htaccess (HTTPS redirect, hardening)
src/main.tsx, App.tsx      entry + page composition
src/i18n/content.ts        ALL text in 4 languages (content separated from presentation)
src/i18n/LanguageContext   language state, localStorage persistence, <html lang>, <title>, meta
src/components/            Header, Hero, Education, Journey, Achievements, Noilence, Skills, Contact, CosmicBackground
src/hooks/                 useRevealOnScroll (IntersectionObserver animations)
docs/diagrams/             Mermaid sources: sitemap, use-case, sequence, component
AGENTS.md                  instructions for AI coding agents
```

## Deployment (InfinityFree)
1. `npm run build`
2. Upload the **contents** of `dist/` (including `.htaccess`) into `htdocs/` via File Manager or FTP.
3. Open `https://<subdomain>` and run the deployed-site checks from the report.

## Licenses / reused components
| Component | License |
|---|---|
| React, React DOM | MIT |
| Vite, @vitejs/plugin-react | MIT |
| Tailwind CSS, PostCSS, Autoprefixer | MIT |
| lucide-react icons | ISC |
| Inter font (Google Fonts) | SIL Open Font License 1.1 |
| Bolt.new starter template | generated scaffold |

Personal photos, certificates and texts © 2026 Saida Sandibekova — not licensed for reuse.
