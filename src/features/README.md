# Feature folders

These folders follow the public sections in [BetterSolano's main branch](https://github.com/BetterSolano/bettersolano/tree/main)
and [website](https://bettersolano.org/), adapted for Better Biliran.

`coming-soon` is the current home page. The other features are folder scaffolds; their routes,
content, and integrations will be added as they are built. `.gitkeep` files let Git track the
empty folders. Remove each placeholder when its folder gains an implementation.

## Feature map

| Feature         | Scope                                                                 | Planned routes                                                        | Translation group |
| --------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------- |
| `coming-soon`   | Current building-in-progress page                                     | `/` (active)                                                          | `comingSoon`      |
| `home`          | Future public homepage, featured information, local overview          | `/` (replaces coming-soon when ready)                                 | `home`            |
| `services`      | Service directory, categories, requirements, fees, and office details | `/services`, `/services/category/[category]`, `/services/[slug]`      | `services`        |
| `government`    | Government overview, officials, and offices                           | `/government`, `/government/officials`                                | `government`      |
| `statistics`    | Population and other published local statistics                       | `/statistics`                                                         | `statistics`      |
| `legislative`   | Ordinances and resolutions                                            | `/legislative`, `/legislative/ordinances`, `/legislative/resolutions` | `legislative`     |
| `transparency`  | Budgets, financial reports, and public projects                       | `/transparency`, `/transparency/budget`                               | `transparency`    |
| `news`          | Announcements and community updates                                   | `/news`, `/news/[slug]`                                               | `news`            |
| `contact`       | Contact information and office locations                              | `/contact`                                                            | `contact`         |
| `faq`           | Frequently asked questions                                            | `/faq`                                                                | `faq`             |
| `legal`         | Privacy policy and terms of use                                       | `/privacy`, `/terms`                                                  | `legal`           |
| `accessibility` | Accessibility statement and guidance                                  | `/accessibility`                                                      | `accessibility`   |
| `sitemap`       | Human-readable site directory                                         | `/sitemap`                                                            | `sitemap`         |

BetterSolano's `service-details` pages belong with `services`. Its `budget` section belongs
with `transparency`, and its `privacy` and `terms` pages belong with `legal`.

## Inside a feature

Each planned feature starts with:

```text
features/<feature>/
├── components/   # UI used only by this feature
└── pages/        # Screens composed by Next.js route entry points
```

The current holding screen is in `coming-soon/pages/coming-soon-page.tsx`. Its logo and
footer are shared components, so they stay in `src/components/`.

Use names such as `services-page.tsx`, `service-detail-page.tsx`, and `service-card.tsx`
as those screens and components are implemented. Service categories share the directory
feature rather than needing a separate feature for each category.

Add data access, hooks, types, and utilities inside their feature when needed. Move code to
`src/components/` or `src/lib/` when it has a shared purpose. Import directly from the owning file.

## Connecting a feature

1. Implement its screen in `pages/` and its local UI in `components/`.
2. Add copy to `src/assets/locales/en/translation.js` under the feature's translation group.
   For features with several pages, use page groups such as `legal.privacy.title` and
   `legal.terms.title`; keep each page's title, description, and content together.
3. When the page is ready to be public, add its route in `src/app/` and export its metadata there.
4. Run `pnpm check` and `pnpm build`.

Only `src/app/` defines routes. The `pages/` folders here organize screens and do not expose URLs.
Keep framework files such as `not-found.tsx`, `sitemap.ts` (the XML sitemap), and `robots.ts`
in `src/app/` when they are needed.

Use verified Biliran sources when adding content. The Solano reference supplies the section
structure; Biliran's officials, contacts, requirements, fees, and statistics need their own sources.
