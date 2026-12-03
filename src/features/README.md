# Feature folders

These folders follow the public sections in [BetterSolano's main branch](https://github.com/BetterSolano/bettersolano/tree/main)
and [website](https://bettersolano.org/), adapted for Better Biliran.

`home` is the current homepage. It uses public data for search, leadership, municipalities,
financial summaries, and contacts. `government` provides the provincial directory and eight
municipal directories at `/government/[municipality]` (for example, `/government/almeria`).
Municipal directories show the mayor, vice mayor, elected council, and selected administrative
personnel, with dated official sources and explicit coverage gaps.
`statistics` provides dated provincial charts and interactive municipality comparisons at `/statistics`.
`municipalities` provides one province overview and interactive municipality explorer at `/municipalities`.
Municipal selections update details within the same page; individual municipality routes are not exposed.
Below the explorer, a Leaflet street map restricts panning and zooming out to the Biliran area,
including Maripipi and Higatangan. OpenStreetMap tiles load directly in the browser, with attribution.
The adjacent weather card requests Open-Meteo current estimates and a five-day forecast for Naval
(11.5629, 124.3972), a reference point rather than a provincial average. It uses Philippine time,
refreshes every 30 minutes, and offers retry on errors or stale responses. No location permission
or API key is needed. The free Open-Meteo endpoint is for non-commercial use within its
[usage limits](https://open-meteo.com/en/terms); revisit the provider plan if the site's use changes.
Keep the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/)
in mind when changing caching, attribution, or traffic volume.
The other features remain folder scaffolds; their routes and integrations will be added as they
are built. `coming-soon` is the previous holding screen.
`.gitkeep` files let Git track empty folders; remove each when its folder gains an implementation.

## Feature map

| Feature          | Scope                                                                     | Planned routes                                                        | Translation group |
| ---------------- | ------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------- |
| `coming-soon`    | Previous building-in-progress screen                                      | None                                                                  | `comingSoon`      |
| `home`           | Public homepage, directory search, leadership, budget, and contacts       | `/` (active)                                                          | `home`            |
| `services`       | Service directory, categories, requirements, fees, and office details     | `/services`, `/services/category/[category]`, `/services/[slug]`      | `services`        |
| `government`     | Government overview, officials, and offices                               | `/government`, `/government/[municipality]` (active)                  | `government`      |
| `statistics`     | Population, households, municipality comparisons, economy, and budget     | `/statistics` (active)                                                | `statistics`      |
| `municipalities` | Province overview, interactive map, local statistics, schools and leaders | `/municipalities` (active)                                            | `municipalities`  |
| `legislative`    | Ordinances and resolutions                                                | `/legislative`, `/legislative/ordinances`, `/legislative/resolutions` | `legislative`     |
| `transparency`   | Budgets, financial reports, and public projects                           | `/transparency`, `/transparency/budget`                               | `transparency`    |
| `news`           | Announcements and community updates                                       | `/news`, `/news/[slug]`                                               | `news`            |
| `contact`        | Contact information and office locations                                  | `/contact`                                                            | `contact`         |
| `faq`            | Frequently asked questions                                                | `/faq`                                                                | `faq`             |
| `legal`          | Privacy policy and terms of use                                           | `/privacy`, `/terms`                                                  | `legal`           |
| `accessibility`  | Accessibility statement and guidance                                      | `/accessibility`                                                      | `accessibility`   |
| `sitemap`        | Human-readable site directory                                             | `/sitemap`                                                            | `sitemap`         |

BetterSolano's `service-details` pages belong with `services`. Its `budget` section belongs
with `transparency`, and its `privacy` and `terms` pages belong with `legal`.

## Inside a feature

Each planned feature starts with:

```text
features/<feature>/
├── components/   # UI used only by this feature
└── pages/        # Screens composed by Next.js route entry points
```

The homepage is in `home/pages/home-page.tsx`, with sections in `home/components/` and public
data selection in `home/data/home-data.ts`. Header, footer, branding, and icons are shared in
`src/components/`. Search, mobile navigation, and the municipality explorer use Client Components.
The explorer links a clickable SVG map and municipality list to population, barangay, school
coverage, and official details. Its section and data preparation stay on the server. Search
results link to official source websites.

The government page uses `government/pages/government-page.tsx` and its own section components.
Public source lookups and contact formatting shared by both features live in `src/lib/public-data.ts`.
Feature types live in each feature's `types.ts`; shared component props live in their owning
component folder's `types.ts`. Import types directly with `import type`.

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

The public data collection is in [`src/assets/data`](../assets/data/README.md), grouped into
`services/`, `government/`, `transparency/`, and `legislative/`. Office contacts live in
`government/departments/`; municipal mayors and vice mayors are in
`government/municipal-officials.json`, alongside council members and selected administrative
personnel. Municipal contacts are embedded in each municipal record and share its source IDs.
The homepage and municipality explorer select only leadership records. The shared source
catalogue stays in `data/sources.json`.
Import JSON directly from its folder and read its coverage and date notes before displaying a
record. The homepage displays selected records; the services folder remains a placeholder.
Do not publish requirements, fees, or processing times until Biliran sources verify them.
