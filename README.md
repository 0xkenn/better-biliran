# Better Biliran

A BetterLGU project for public information and local government services in Biliran, Philippines.

![Version](https://img.shields.io/badge/version-0.1.0-green)
![Status](https://img.shields.io/badge/status-in_development-orange)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

## About

We're building Better Biliran to help residents find the information they need before visiting a
government office. The first release will focus on a service directory with requirements, fees,
processing times, and office contact details.

The homepage includes a searchable public information directory, provincial leadership, municipal
mayors and vice mayors, budget information, and office contacts. Service guides are still being
researched; requirements, fees, and processing times will be published once verified.

The `/government` page lists provincial leadership, board members, department heads, and municipal
officials. Source links and record notes are included throughout the directory.

## Technology Stack

| Category               | Technology                                                                                                                          |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Framework              | Next.js 16 with App Router                                                                                                          |
| UI                     | React 19 with React Compiler                                                                                                        |
| Language               | TypeScript                                                                                                                          |
| Styling                | Tailwind CSS 4                                                                                                                      |
| Fonts                  | [Geist](https://vercel.com/font), loaded with [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) |
| Build and minification | Next.js with Turbopack                                                                                                              |
| Linting                | Oxlint                                                                                                                              |
| Formatting             | Oxfmt                                                                                                                               |
| Package manager        | pnpm                                                                                                                                |

## Quick Start

You'll need Node.js 24 and pnpm 12.9.1. From the project directory:

```bash
nvm use
pnpm install
pnpm hooks:install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

`nvm use` selects the Node.js version in `.nvmrc`. If you don't use nvm, use Node.js 24 with your
preferred version manager.

Edit `src/features/home/pages/home-page.tsx` to change the homepage.
`src/app/page.tsx` connects it to the home route. The browser updates as you save changes.

## Development Commands

| Command              | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| `pnpm dev`           | Start the development server                            |
| `pnpm lint`          | Check code with Oxlint; warnings fail the check         |
| `pnpm lint:fix`      | Apply safe, automatic lint fixes                        |
| `pnpm format`        | Format files with Oxfmt                                 |
| `pnpm format:check`  | Check formatting without changing files                 |
| `pnpm typecheck`     | Generate Next.js route types and run TypeScript checks  |
| `pnpm check`         | Run lint, formatting, and type checks                   |
| `pnpm hooks:install` | Enable this repository's Git hooks in the current clone |
| `pnpm build`         | Build the application for production                    |
| `pnpm start`         | Serve the production build                              |

Oxlint checks JavaScript and TypeScript code, including React Hooks, Next.js conventions, and JSX
accessibility. `pnpm typecheck` runs the TypeScript compiler separately.

Oxfmt skips generated files, build output, and the dependency lockfile.

## Project Structure

```text
better-biliran/
├── .githooks/
│   └── pre-commit           # Run checks before each commit
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js routes and metadata
│   │   ├── icon.tsx        # Browser icon
│   │   ├── layout.tsx      # Root layout, fonts, and viewport settings
│   │   └── page.tsx        # Home route and page metadata
│   ├── assets/
│   │   ├── data/           # Sourced government, transparency, and legislative JSON
│   │   └── locales/
│   │       └── en/
│   │           └── translation.js  # English i18next resources
│   ├── components/         # Reusable UI
│   │   ├── branding/
│   │   │   └── brand-logo.tsx
│   │   └── layout/
│   │       ├── site-header.tsx
│   │       └── site-footer.tsx
│   ├── features/           # Screens and code grouped by feature
│   │   ├── accessibility/
│   │   ├── coming-soon/
│   │   │   └── pages/coming-soon-page.tsx
│   │   ├── contact/
│   │   ├── faq/
│   │   ├── government/
│   │   ├── home/
│   │   ├── legal/
│   │   ├── legislative/
│   │   ├── news/
│   │   ├── services/
│   │   ├── sitemap/
│   │   ├── statistics/
│   │   └── transparency/
│   ├── lib/
│   │   └── i18n.ts         # i18next setup for Server Components
│   └── styles/
│       └── globals.css     # Global styles, brand colors, and Tailwind setup
├── .nvmrc                  # Node.js version
├── .oxfmtrc.json            # Formatter settings
├── .oxlintrc.json           # Lint rules
├── AGENTS.md               # Guidance for coding agents
├── next.config.ts          # Next.js and React Compiler settings
├── package.json            # Dependencies and commands
├── pnpm-lock.yaml          # Locked dependency versions
├── pnpm-workspace.yaml     # Dependency build permissions
└── tsconfig.json           # TypeScript settings and import aliases
```

Each planned feature has `pages/` and `components/` folders. See the
[feature guide](src/features/README.md) for their scope, planned routes, and translation groups.
The public homepage uses the `home` feature. The previous `coming-soon` screen remains available
in the codebase but is not routed.

Keep each feature's screens in `src/features/<feature>/pages/` and its local UI in `components/`.
Move UI into `src/components/` when it can be shared across features. Routes in `src/app/`
compose those screens; global styles live in `src/styles/`. The `@/*` import alias points to `src/`.
Keep feature types in `src/features/<feature>/types.ts` and shared component props in the owning
component folder's `types.ts`.

Add folders for hooks, data access, and utilities as they become necessary. Avoid a top-level
`src/pages/` folder: Next.js reserves that name for its Pages Router, while this project uses App Router.

Page text and metadata use i18next. Edit `src/assets/locales/en/translation.js` for English copy;
`src/lib/i18n.ts` loads those resources and provides `getTranslations()` to Server Components.
Translation keys are checked by TypeScript. English is the only configured language for now.
Group strings by page or module, such as `home`, `navigation`, and `footer`. Each page owns its title,
description, and content strings; its route exports the corresponding metadata.

## Contributing

Content research is part of the work. When adding service information, include the source and the
date you checked it so others can verify the details.

For code changes, enable the commit hook with `pnpm hooks:install`. Run `pnpm build` when changing
application code, dependencies, or build configuration. Describe what changed and how you checked it.

## License

The project source code is licensed under the [MIT License](LICENSE).

Copyright (c) 2026 Better Biliran contributors.

[Bootstrap Icons](src/assets/icons/README.md) retains its own MIT copyright notice.
Adapted BetterSolano card styles retain their notice in [third-party notices](THIRD_PARTY_NOTICES.md).
Public records retain their source references; the project license does not replace the original
terms for linked government documents or third-party assets.
