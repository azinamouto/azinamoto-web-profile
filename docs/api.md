# SEIJAKU API Reference

## Overview

SEIJAKU is a client-first React + TypeScript portfolio. Core content is statically available without a backend; server infrastructure is reserved for functionality that actually requires it.

## Base URL

Development: `http://localhost:3000`
Production: `https://azinamoto-web-profile.vercel.app`

## Endpoints

### GET /

Serves the portfolio entry point (`index.html`) bootstrapping the React application.

## Routes

| Route | Page | Description |
|---|---|---|
| `/` | HomePage | Landing / hero section |
| `/projects` | ProjectsIndexPage | Index of featured projects |
| `/projects/:id` | ProjectDetailPage | Individual project case study |
| `/archive` | ArchivePage | Archived engineering work |
| `*` | NotFoundPage | Fallback for unknown routes |

## Data

Project metadata lives in `src/data/projects.ts` and typed in `src/types/portfolio.ts`.

### Project type

```ts
interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: 'concept' | 'in-progress' | 'deployed' | 'archived';
  featured?: boolean;
  repo?: string;
  demo?: string;
}
```

## Headers

| Header | Value | Notes |
|---|---|---|
| `Content-Type` | `text/html; charset=utf-8` | HTML responses |
| `Cache-Control` | `public, max-age=31536000, immutable` | Versioned assets |

## Errors

Client-side routing renders `NotFoundPage` for unmatched paths. No server-side error endpoints are exposed.
