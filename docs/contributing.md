# Contributing Guidelines

## How to contribute

1. Fork the repository.
2. Create a feature branch from `main`: `git checkout -b feature/your-feature`
3. Make your changes.
4. Commit with conventional messages: `git commit -m "type(scope): description"`
5. Push your branch: `git push origin feature/your-feature`
6. Open a pull request against `main`.

## Commit message convention

Use conventional commits:

- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation changes
- `style:` formatting, missing semicolons, etc.
- `refactor:` code change that neither fixes a bug nor adds a feature
- `perf:` performance improvements
- `test:` adding or correcting tests
- `chore:` build process, auxiliary tools, libraries

Example: `feat(sections): add AchievementsSection`

## Code style

- TypeScript strict mode is enabled (`tsc --noEmit` for lint).
- Tailwind CSS v4 for styling.
- Follow existing component structure in `src/components` and `src/sections`.
- Keep components small and single-purpose.

## Pull request requirements

- Lint passes (`npm run lint`).
- Build succeeds (`npm run build`).
- PR describes the change and links any related issue.

## License

This is a personal portfolio. Reuse of code is permitted with attribution.
