# AGENTS.md — instructions for AI coding agents

## Scope
Static personal portfolio of Saida Sandibekova (KBTU, Computer Engineering & Systems, 2nd year).
Single page, no backend, no auth, no analytics, no cookies. Must work on InfinityFree static hosting.

## Hard rules
- Never invent achievements, grades, dates or awards. Only use facts in `src/i18n/content.ts`.
- Name spelling: EN/TR "Saida Sandibekova", KK/RU "Саида Сандибекова".
- Never publish phone number, home address, ID numbers, grades, or photos of other people.
- Every user-visible string goes into `src/i18n/content.ts` for **all four** languages (kk, ru, en, tr). No hard-coded text in components (including aria-labels).
- Do not add packages unless necessary; icons from `lucide-react` only. No secrets / API keys in the repo.
- Keep the cosmic purple design; do not restyle the Achievements constellation without approval.
- Respect `prefers-reduced-motion`; animations are CSS only.

## Conventions
- Components in `src/components/PascalCase.tsx`, imports via `@/` alias.
- Tailwind utility classes; shared styles in `src/index.css` (`glass-panel`, `reveal`, `text-glow`).
- Commit messages: imperative, one concern per commit.

## Commands
`npm run typecheck && npm run lint && npm run build` must pass before any commit.

## Acceptance criteria (summary)
- AC: switching language changes all text, `<html lang>`, `<title>` and meta description, and persists after reload.
- AC: no horizontal scroll at 320px, 375px, 768px, 1024px, 1440px.
- AC: all images have alt text; all interactive elements reachable by keyboard.
- AC: all certificate links return HTTP 200 on the deployed site.
