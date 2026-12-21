# Deployment Guide

## Platform

SEIJAKU is a static Vite + React application intended for deployment on Vercel. A NestJS backend is optional and only required for server-side functionality.

## Build

```bash
npm install
npm run build
```

Output is emitted to `dist/`. Preview locally with:

```bash
npm run preview
```

## Vercel deployment

1. Connect the repository to Vercel.
2. Configure the build command: `npm run build`
3. Configure the output directory: `dist`
4. Install command: `npm install`
5. Add environment variables under Settings → Environment Variables if a backend is wired up.

## Environment variables

| Variable | Purpose | Required |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL for the optional NestJS API | No |
| `VITE_GOGENAI_KEY` | Google Generative AI key for AI features | No |

## Optional backend (NestJS)

When server-side functionality is required:

```bash
npm run start:dev --workspace=apps/api
```

Backend routes are mounted separately and are not part of the static portfolio build.

## Notes

- Core portfolio content remains available without a backend.
- Replace repository placeholders in README before publishing.
- Confirm workspace scripts match actual `package.json` files before publishing.
