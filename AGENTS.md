# AGENTS.md — working agreement for AI coding agents

Scope: single-developer static portfolio (React 18 + TypeScript + Vite 7 + Tailwind CSS 3). No backend, no database, no server-side routing — deploy target is static hosting (InfinityFree).

## Commands

- `npm run dev` — dev server
- `npm run build` — production build (must succeed before any hand-off)
- `npm run typecheck` — `tsc --noEmit -p tsconfig.app.json`
- `npm run lint` — ESLint (zero errors expected; warnings in context files are configured in `eslint.config.js`)
- `npx vitest run` — full test suite (all tests must pass)

## Conventions

- React function components only; no class components.
- Use the `@/` path alias for imports inside `src/`.
- All user-visible text comes from `src/i18n/dictionaries.ts` (`t`) or `src/i18n/premium.ts` (`copy`). Never hard-code copy in components.
- Keep the `en`, `ru` and `kz` dictionaries structurally identical — a test asserts path parity.
- Theme via CSS custom properties and the `data-theme` attribute; light is the default. Do not introduce new color systems.
- Animations must degrade under `prefers-reduced-motion`.
- Accessibility baseline: keyboard-operable controls, accessible names on icon-only buttons, visible focus, contrast in both themes, usable from 320 px viewport width.

## Hard rules

- Truthfulness: never add certificates, employers, statistics, photos, emails or phone numbers that the owner has not confirmed. Contact channels are limited to the Formspree form and the owner's real social profiles.
- Keep the output statically hostable: relative asset paths (`base: './'`), no server dependencies. Do not add backend services or databases.
- Do not expose credentials; the Formspree endpoint is public by design.
- Do not add npm packages unless the task cannot be solved with react, react-dom, tailwindcss and lucide-react.

## Acceptance criteria for any change

1. `npm run typecheck` passes.
2. `npx vitest run` passes (currently 22 tests).
3. `npm run lint` reports no errors.
4. `npm run build` succeeds.
5. Both themes remain readable; EN/RU/KZ all render correct text.
6. No private data introduced; existing features and design preserved.

## Known manual-only checks

Real Formspree delivery, visual responsiveness at 320–1920 px, screen-reader pass and `t.me` deep links on mobile cannot be verified automatically.
