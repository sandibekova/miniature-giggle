# Project memory

## Product intent & audience

- Single-page personal portfolio for Sandibekova Saida, 2nd-year Computer Engineering & Systems student at KBTU; static frontend only (no backend/auth).
- Fully multilingual: Kazakh (default), Russian, English, Turkish; switcher (KK | RU | EN | TR) persists across sections, updates in place, and remembers choice between visits.
- Sections: Home, Education, Achievements, Noilence Project, Skills & Languages, Contact.
- Key facts encoded in content: AWARDX 2024 Top 10 Young Entrepreneurs Finalist; FIRST LEGO League Central Asia 2024 Motivate Award (team leader); ECOHACK Almaty 2nd place; International Chinese Olympiad 3rd degree; 10 years of dance + festival diploma; education incl. Bilim Innovational Lyceum (Atyrau); roles: PM of Noilence, English curator at OneBilim, IELTS 7.5; contacts: Telegram @saidainitheart, s_sandibekova@kbtu.kz + privacy statement.
- Noilence project: AquaBot robot addressing water pollution/limited monitoring; problem–solution–impact–achievements structure (ECOHACK, Almaty Creativity Step, Enactus).

## Brand personality & voice

- Futuristic cosmic, professional yet personal; aspirational student-entrepreneur tone.

## Visual design & UX direction

- Deep-space dark theme; purple–violet aurora blobs (4 drifting), ~90 twinkling star dots, occasional shooting stars; electric-purple glow accents.
- Inter typography; mobile-first responsive 320px → large desktop.
- Signature components:
  - Constellation achievement cards (5 cards, star-dot decorations; hover/tap scale + glow + expand; keyboard operable via Enter/Space). User explicitly likes these — do not modify.
  - Noilence visual: real AquaBot model image (`image.png`) replaced the earlier cartoon SVG; slow Y-axis rotation (~10s cycle, gentle 3D tilt), pulsing purple-to-fuchsia glow (~4.5s breath); the two orbit rings with travelling dots kept, framing the image.
- UX patterns: sticky glass header with scroll-spy nav highlighting, hamburger on mobile, smooth scrolling, skip-to-content link, reveal-on-scroll hook, staggered education timeline, animated language-level bars, floating portrait with glow ring.
- Accessibility: semantic HTML, contrast, alt texts, keyboard friendly, `prefers-reduced-motion` overrides added for new robot animation classes; animations CSS-preferred and purposeful only.

## Decisions, constraints & rationale

- Single-page app over multi-page for simpler navigation and language state.
- Content separated from presentation: all four languages live in one data file; components consume it.
- Performance: CSS-only animations, no extra UI/icon packages (Lucide only, per `.bolt/prompt` global rules); `@/` path alias per `.bolt/prompt`.
- AquaBot visual: user wanted a "real" look over cartoon — switched from inline SVG to raster image asset; rotation/glow done via CSS so no JS animation cost.
- Build verified clean; fixed missing imports during dev.
- Education timeline dots removed — couldn't be positioned reliably against center line.

## Open questions & assumptions

- Portrait is a free stock placeholder; awaiting Saida's real photo to swap in.
- Kazakh assumed as default language (not explicitly prioritized by user).
- Assumed single-page is acceptable ("multi-page or single-page" was left open).