# Aibek Doskeyev — Portfolio

Personal portfolio website for Aibek Doskeyev, Software Engineering (Information Systems) student at KBTU. Built as a Software Engineering (TSIS) course project.

Slogan: **Discipline. Ambition. Technology.**

## Tech stack

- React 18 + TypeScript + Vite 7
- Tailwind CSS 3 with CSS custom properties for theming
- lucide-react icons
- Vitest + React Testing Library

The site is fully static: no backend, no database, no server-side routing. It is designed for static hosting such as InfinityFree (`base: './'`, relative favicon path in `index.html`).

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | ESLint over the project |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npx vitest run` | Run the test suite |

## Architecture

```
src/
  App.tsx                  # Site composition inside LanguageProvider > ThemeProvider
  components/
    PremiumSections.tsx    # All premium page sections (hero, bento, about … footer)
    PremiumNavbar.tsx      # Fixed navbar: scroll progress, active section, mobile menu
    Assistant.tsx          # Local-only AD Assistant chat widget
    Terminal.tsx           # Interactive terminal section
    CommandPalette.tsx     # Ctrl/Cmd+K command palette
    BackToTop.tsx          # Scroll-to-top control
    ScrollReveal.tsx       # Global scroll reveal observer
    Section.tsx            # Reveal animation wrapper
  i18n/
    dictionaries.ts        # Typed EN/RU/KZ base dictionary (Dict type)
    premium.ts             # EN/RU/KZ premium section copy (PremiumCopy type)
    LanguageContext.tsx    # Language provider: t + copy, persistence, html lang/title
  lib/
    assistant.ts           # Local assistant intent matching (no external APIs)
    terminal.ts            # Terminal command resolver
  theme/
    ThemeContext.tsx       # Light/dark theme, data-theme attribute, persistence
  test/                    # Vitest suites
```

## Conventions

- Import project modules with the `@/` alias (maps to `src/`).
- All user-facing text lives in the dictionaries — no hard-coded copy in components.
- EN, RU and KZ dictionaries must stay structurally identical (enforced by tests).
- Light theme is the default; dark theme is set via the `data-theme` attribute on `<html>`.
- Respect `prefers-reduced-motion` for all animations.
- Keep the build static-host compatible: relative asset paths only.

## Truthfulness constraints

Only verified facts about the owner are published: no invented certificates, statistics, photos, email addresses or phone numbers. Contact is possible through the Formspree-backed form and the listed social profiles (Instagram, Telegram) only.

## Deployment (InfinityFree)

1. `npm run build`
2. Upload the contents of `dist/` to `htdocs/`.
3. No server configuration is needed; navigation is anchor-based and works from any static host.
