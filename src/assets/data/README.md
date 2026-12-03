# Biliran public data

Public information gathered on **December 1, 2026**, for the **Province of Biliran**.
This is an initial collection, with coverage and missing information recorded in each file.
It includes national projects located in the province and its congressional representative.
Municipal records were expanded on **December 2, 2026**: all eight municipalities have
mayors, vice mayors, eight elected council members, and selected administrative personnel.

Like [BetterSolano's data folder](https://github.com/BetterSolano/bettersolano/tree/main/data),
these are plain JSON files. They live under `src/assets/data` so Next.js Server Components can
import them directly. The homepage uses selected records and provides search links to official
sources; `/government` displays the officials and office directory. These files do not expose
raw-data endpoints.

```text
data/
├── government/
│   ├── departments/
│   │   └── contacts.json
│   ├── municipal-officials.json
│   └── officials.json
├── legislative/
│   ├── ordinances.json
│   └── resolutions.json
├── services/
│   └── .gitkeep
├── transparency/
│   ├── budget.json
│   └── projects.json
├── sources.json
└── README.md
```

| File                                   | Contents                                                                   |
| -------------------------------------- | -------------------------------------------------------------------------- |
| `government/officials.json`            | 20 provincial officials and Biliran's congressional representative         |
| `government/municipal-officials.json`  | 80 elected municipal officials and 13 administrative/facility personnel    |
| `government/departments/contacts.json` | 16 office, health, utility and emergency directory entries                 |
| `transparency/budget.json`             | 2026 General Fund budget, selected Q3 SRE figures and 18 report references |
| `transparency/projects.json`           | 10 infrastructure projects and social programs                             |
| `legislative/ordinances.json`          | 6 provincial ordinances, series 2025                                       |
| `legislative/resolutions.json`         | 6 resolutions from July 2026 sessions                                      |
| `sources.json`                         | Official source URLs, retrieval details and review limitations             |

`services/` is reserved for service records, categories, requirements and fees as they are
verified. Its `.gitkeep` tracks the empty folder; remove it when adding the first dataset.
The contact directory also includes public service hotlines and utilities, so not every
entry is a government department. Features can share these records without copying them.
The source catalogue stays at the root because every group uses it.

## Reading the records

Each file has `schemaVersion`, `jurisdiction`, `checkedAt`, `coverage`, `records` and `gaps`.
IDs are stable identifiers for future imports. Each content record's `sourceIds` resolves to
`sources.json`; an official's non-null `contactId` resolves to
`government/departments/contacts.json`. Missing values are `null` or empty lists, never
invented names, dates or amounts. Municipal records identify their municipality explicitly.

Import from the owning folder, for example
`@/assets/data/government/municipal-officials.json` or `@/assets/data/transparency/budget.json`.

`checkedAt` is the date the sources were checked. It does not mean every source was updated
that day. Project `reportedStatus` belongs to its `statusAsOf` date. Undated office pages and
older appointment evidence are identified in the records. Telephone numbers have not been
test-called, and email addresses have not been test-mailed. Facebook URLs come from links
on the provincial website; no Facebook ownership verification was performed.

The source catalogue includes the [provincial website](https://biliran.gov.ph/), its
[financial disclosures](https://biliran.gov.ph/full-disclosure/), the
[official legislative archive](https://bp-sangguniangpanlalawigan.com/), and reports from the
[Philippine Information Agency](https://pia.gov.ph/). The province links to the legislative
archive and announced its launch on May 18, 2026. Its public API was used to locate records;
administrative fields, user accounts and unrelated metadata were not copied.

Municipal elected officials now follow DILG's directory **as of February 2026**, for the
**2025–2028** term. DILG links the Google Sheet in its official FOI response, recorded in
`sources.json`. The public visualization query filters column B to `BILIRAN`; provincial
rows are excluded from the import. Each of the eight municipalities has one mayor, one
vice mayor and eight elected Sangguniang Bayan members. Ex-officio members and barangay
officials have not been verified. Existing leadership IDs are preserved.

Municipal schema version 2 adds `category`, `contact`, `checkedAt`, and (for DILG records)
`sourceName`. Embedded municipal contacts use the same source IDs as their official.
`sourceLocation.filteredQueryRow` is one-based within the filtered response, including
provincial rows; it is not an original sheet row number. The response SHA-256 and query URL
are retained in the catalogue. Name/address capitalization is normalized; raw names are
retained. Zero-only and `-1` phone placeholders are omitted. Two `gamil.com` addresses are
withheld and documented, not silently corrected. Published contacts may be shared by offices.

DILG confirms Jake Sison Espina as Kawayan vice mayor, supporting the UP report over the
conflicting DBM entry. DILG spells Culaba's vice mayor Leslie Ann Uyvico Jayme; the earlier
DBM spelling and stable record ID are retained in the notes. DILG's term label does not
prove continued incumbency through the retrieval date.

The 13 administrative/facility personnel records come from PSA and DBM reports, a PhilGEPS
procurement notice, and PhilHealth directories. These establish reported roles, not legal
appointment status. Older 2025 records remain visibly dated and require reconfirmation.
Only public professional contacts are used. The malformed Almeria RHU phone and ambiguous
Naval health-office email are omitted. A full municipal staff roster is still unavailable.

`/government/[municipality]` presents leadership first, then elected council members and
administrative personnel. Peers are alphabetized rather than assigned an invented rank.
The homepage and municipality explorer continue to select only `leadership` records.

## Financial figures

Amounts are numeric Philippine pesos, not millions of pesos. The 2026 General Fund budget
lists **PHP 1,371,723,935.00** in planned expenditure. Its four expenditure groups and
financing sources reconcile to the reported total at two decimal places.

The Google Sheets CSV conversion of the annual budget contains broken formula references.
Budget figures were instead read from the original XLSX's stored values, rounded to centavos.
Cell references, the download URL and the file's SHA-256 are retained in the data.

Q3 SRE targets/appropriations are separate from reported General Fund and Special Education
Fund figures. The report says “Q3, 2026” without explicitly specifying quarter-only versus
cumulative totals, so that distinction remains unresolved. Do not sum quarterly reports
without establishing their basis. Current expenditure, non-operating expenditure, prior-year
payables and continuing appropriations remain separate source lines.

The document catalogue includes links whose contents have not been reviewed. They have
`contentReviewed: false`. The COA 2024 SEF audit entry was found through its official search
listing, but direct access returned HTTP 403; no audit findings were extracted. The DBM
Table F.12 reference is also included without transcribed figures. Neither is used as a
substitute for the provincial budget or evidence of audited spending.

## Legislative records

These are selected document references with short editorial titles. The PDFs remain the
source for the full wording. Their first and signature pages were checked for document
numbers, session dates and governor approval dates. Gzip-compressed PDF URLs are preserved;
download and decompress them before opening in a PDF reader if necessary.

The archive's date field often records the later approval date. `sessionDate`,
`governorApprovalDate` and `archiveDate` are therefore stored separately. No effective date,
current enforceability or absence of later amendments is inferred. Ordinance 28 has an
inconsistent continuation heading in the source PDF, recorded in its notes.

## Updating the collection

1. Read the relevant official source and add or update its entry in `sources.json`.
2. Preserve existing record IDs. Update facts together with their source dates and notes.
3. Keep estimates, appropriations, disbursements and actual expenditure distinct. A proposed
   project or scheduled event stays at that status until another source establishes progress.
4. Record unresolved discrepancies in `notes` or `gaps`. Keep missing values empty.
5. Check that source/contact references resolve, financial subtotals reconcile, and the JSON
   parses, then run `pnpm check`.

## Municipality statistics

`statistics/province.json` adds provincial census history (2010–2024), 2024 household
counts, economic output (2022–2024 at constant 2018 prices), preliminary 2023 family
income/expenditure, 2023 population poverty incidence, and selected January 2026 animal
inventories. These are dated snapshots from PSA's February 2026 Biliran Quickstat and
the 2024 OpenSTAT household table, not claims about the latest release. Source pages
and units are retained; peso amounts reported in thousands are multiplied by 1,000.
Average household size uses household population (183,674), not total population.
Municipal household counts, economic sector shares and crop/fish production are not yet
included. The `/statistics` page reuses existing school, municipality and budget records.

`statistics/municipalities.json` contains all eight municipalities' **2024 POPCEN** population
and barangay counts dated **July 31, 2025**, transcribed from PSA's PSGC municipality pages.
Each record links to its own PSA entry in `sources.json`. The province overview sums these
records: 184,095 residents and 132 barangays. These are dated counts, not live estimates.

`education/schools.json` contains all **143 unique schools** listed across the three pages of
DepEd's Biliran National Inventory Dashboard, retrieved December 1, 2026. Counts are derived
from these records: Almeria 18, Biliran 14, Cabucgayan 14, Caibiran 19, Culaba 14, Kawayan 21,
Maripipi 12, and Naval 31. They describe inventory coverage, not all schools, colleges, or
current admissions availability. The dashboard's clock-based timestamp is not a reference year.

The dashboard does not identify municipalities. School IDs were joined to DepEd's FY 2025
MOOE allocation tables (108 matches) and SY 2020-2021 address masterlist (35 remaining matches,
PDF pages 311-313). Each record retains its location source, PDF page, source name, and NID
page. Overlapping location assignments agree. Older location evidence remains explicit.
School names and IDs are displayed as listed by NID; project statuses are not used.

School levels are matched by ID to the curricular-offering column of the SY 2020–2021
masterlist (PDF pages 311–313). All 143 IDs match: 120 `Purely ES` (elementary), 20 `JHS
with SHS` (secondary), and 3 `ES and JHS (K to 10)` (integrated). Each record retains
`levelEvidence` with the source ID, school year, PDF page and original offering. These
are historical classifications, not verified current offerings. Integrated schools are
counted once in a separate group. The page shows the reference year and source link.

The homepage's map uses the user-supplied `biliran-municipalities-3d-unlabeled.svg`, retained in
`src/assets/maps/`. Its surface paths are mapped to municipality names by geographic position
in `src/features/municipalities/data/municipality-map-paths.ts`. Geometry and blue fills are preserved;
the component adds interaction, focus states, and selection labels. The SVG is illustrative,
not an authoritative boundary dataset.

The municipality explorer belongs to `src/features/municipalities/` and is shared by the
homepage and the dedicated `/municipalities` page. All selections display details inline.
The homepage uses the split layout; the dedicated page centers the map above the selectors
and displays school groups across the full width beneath local statistics and leaders.

### Service research starting points

The province's [Citizen's Charter page](https://biliran.gov.ph/citizens-charter/) links to
[a document labeled 2026](https://biliran.gov.ph/wp-content/uploads/2026/04/PGBiliran-Citizens-charter-1-1-2026-compressed.pdf).
The link has been located; its service requirements, fees, and processing times have not
yet been reviewed or transcribed. Use this document as a starting point for the future
Services directory, and distinguish provincial services from municipal and national services.

Published civic information belongs here; interface translations remain in
`src/assets/locales`. Personal PhilSys records and identity information are not part of this
collection.
