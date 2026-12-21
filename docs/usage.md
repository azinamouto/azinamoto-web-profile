# Usage

## Development

```bash
# Install dependencies
npm install

# Start dev server on port 3000
npm run dev

# Open http://localhost:3000
```

## Build

```bash
npm run build
```

Output: `dist/`

## Preview production build

```bash
npm run preview
```

## Clean

```bash
npm run clean
```

Removes `dist/` and `server.js`.

## Type check / lint

```bash
npm run lint
```

Runs `tsc --noEmit`.

## Scripts

| Script | Description |
|---|---|
| `dev` | Start Vite dev server (port 3000) |
| `build` | Production build |
| `preview` | Preview production build |
| `clean` | Remove build output |
| `lint` | TypeScript type check |
