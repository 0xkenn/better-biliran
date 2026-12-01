<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Better Biliran conventions

- Build a public information and service directory first.
- Use pnpm and Node.js 24 (`nvm use`).
- Use TypeScript and the `@/*` alias for imports from `src/`.
- Keep route entry points, layouts, and metadata in `src/app/`. Route pages compose screens from
  `src/features/<feature>/pages/`; keep feature-specific UI in its `components/` folder.
- Follow `src/features/README.md` for feature scope and planned routes. The `home` feature serves
  `/` and `government` serves `/government`; other feature scaffolds do not expose routes.
- Put feature types in `src/features/<feature>/types.ts` and shared component props in the owning
  component folder's `types.ts`. Use type-only imports for these definitions.
- Put reusable UI in `src/components/` (for example, `branding/` and `layout/`) and global styles
  in `src/styles/`. Use direct imports from the owning file.
- Use the shared `Card`, `CardBody`, and `CardFooter` for content cards, and `OfficialCard` for
  leadership cards. Native link/disclosure cards use `card-surface`; card grids use `card-grid`.
- Keep translation resources in `src/assets/locales/<locale>/translation.js` and i18next setup in
  `src/lib/i18n.ts`. Use `getTranslations()` in Server Components; English is the current locale.
- Group translation keys by page or module (for example, `comingSoon` and `footer`). Keep each
  page's title and description with its other strings, and export its metadata from the route page.
- Add hooks, data access, and utility folders when they have a concrete use. `src/pages/` is reserved
  for Next.js Pages Router; this project uses App Router.
- Prefer Server Components for public content. Keep client boundaries around interactive UI.
- The scaffold uses Tailwind CSS and React Compiler.
- Use Oxlint for linting and Oxfmt for formatting. Run `pnpm lint:fix` for safe lint fixes and
  `pnpm format` to format files.
- Run `pnpm check` before handing off changes. Run `pnpm build` when changing application code,
  dependencies, or build configuration.
- Enable the pre-commit hook in each clone with `pnpm hooks:install`. It runs `pnpm check` and
  blocks the commit on failure.
- The hook checks the working tree, including unstaged changes. Fix reported issues before
  retrying the commit; after `pnpm format`, stage the updated files.
- The hook loads `.nvmrc` when nvm is available. Otherwise, Node.js 24 and pnpm must be on the
  Git client's PATH.
