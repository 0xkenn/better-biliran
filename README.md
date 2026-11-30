# Better Biliran

A BetterLGU project for public information and local government services in Biliran, Philippines.

![Version](https://img.shields.io/badge/version-0.1.0-green)
![Status](https://img.shields.io/badge/status-in_development-orange)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

## About

We're building Better Biliran to help residents find the information they need before visiting a
government office. The first release will focus on a service directory with requirements, fees,
processing times, and office contact details.

The project is in early development. The application setup is ready; the directory and public pages
are still to be built.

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

Edit `src/features/coming-soon/pages/coming-soon-page.tsx` to change the holding page.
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
│   │   └── locales/
│   │       └── en/
│   │           └── translation.js  # English i18next resources
│   ├── components/         # Reusable UI
│   │   ├── branding/
│   │   │   └── brand-logo.tsx
│   │   └── layout/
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
The public homepage currently uses the coming-soon feature.

Keep each feature's screens in `src/features/<feature>/pages/` and its local UI in `components/`.
Move UI into `src/components/` when it can be shared across features. Routes in `src/app/`
compose those screens; global styles live in `src/styles/`. The `@/*` import alias points to `src/`.

Add folders for hooks, data access, and utilities as they become necessary. Avoid a top-level
`src/pages/` folder: Next.js reserves that name for its Pages Router, while this project uses App Router.

Page text and metadata use i18next. Edit `src/assets/locales/en/translation.js` for English copy;
`src/lib/i18n.ts` loads those resources and provides `getTranslations()` to Server Components.
Translation keys are checked by TypeScript. English is the only configured language for now.
Group strings by page or module, such as `comingSoon` and `footer`. Each page owns its title,
description, and content strings; its route exports the corresponding metadata.

## Contributing

Content research is part of the work. When adding service information, include the source and the
date you checked it so others can verify the details.

For code changes, enable the commit hook with `pnpm hooks:install`. Run `pnpm build` when changing
application code, dependencies, or build configuration. Describe what changed and how you checked it.
