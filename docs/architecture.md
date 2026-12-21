# Architecture Overview

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript (strict) |
| Build tool | Vite |
| Styling | Tailwind CSS v4 + custom CSS design tokens |
| Animation | Motion for React |
| Routing | React Router DOM |
| Visualization | d3, SVG |
| Optional backend | NestJS |

## Directory structure

```
src/
  App.tsx             # App shell + routing
  index.css           # Global styles + design tokens
  types/              # TypeScript type definitions
  data/               # Static project data
  components/         # Reusable UI components
    diagrams/         # Architecture / skills visualizations
    layout/           # Navbar, Footer, CommandPalette
    ui/               # Primitives (Reveal, etc.)
  pages/              # Route-level pages
  sections/           # Homepage sections (Hero, About, etc.)
```

## Design principles

- **Soft Architectural Minimalism:** strong typography, whitespace, clear hierarchy.
- **Client-first:** core content available without a backend.
- **Maintainability:** inspect before modifying, separate facts from assumptions, verify before claiming.
- **Accessibility:** comfortable spacing, accessible contrast, responsive text.

## Data flow

Static project data (`src/data/projects.ts`) is consumed by page and section components. Types are defined in `src/types/portfolio.ts`. Routing is handled in `src/App.tsx` via React Router.
