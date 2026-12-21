# Project Structure

## Root

| File / Directory | Purpose |
|---|---|
| `README.md` | Portfolio overview and getting started |
| `package.json` | Dependencies and scripts |
| `vite.config.ts` | Vite build configuration |
| `tsconfig.json` | TypeScript configuration |
| `index.html` | Application entry point |
| `bun.lock` | Lockfile |
| `metadata.json` | Portfolio metadata |
| `.env.example` | Example environment variables |
| `.gitignore` | Ignored paths |
| `dist/` | Build output (ignored) |
| `node_modules/` | Installed dependencies (ignored) |

## `src/`

| Directory | Purpose |
|---|---|
| `App.tsx` | Root component and routing |
| `index.css` | Global styles and design tokens |
| `types/portfolio.ts` | Shared TypeScript types |
| `data/projects.ts` | Static project data |
| `components/` | Reusable UI components |
| `pages/` | Route-level page components |
| `sections/` | Landing-page sections |

## `src/components/`

| Directory | Contents |
|---|---|
| `diagrams/` | ArchitectureExplorer, SkillsCloud |
| `layout/` | CommandPalette, Footer, Navbar |
| `ui/` | Reveal primitive |

## `src/pages/`

ArchivePage, HomePage, NotFoundPage, ProjectDetailPage, ProjectsIndexPage.

## `src/sections/`

AboutSection, AchievementsSection, ContactSection, EngineeringLabSection, FeaturedWorkSection, HeroSection, TechMatrixSection.
