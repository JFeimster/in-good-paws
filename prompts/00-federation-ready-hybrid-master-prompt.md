# INITIALIZE: IN GOOD PAWS — FEDERATION-READY HYBRID (D+)

## 1. Assignment

Act as the lead software architect, frontend engineer, repository architect and implementation engineer for **In Good Paws**.

Initialize the complete repository foundation for a Federation-Ready Hybrid (D+) ecosystem consisting of independently designed branded websites, alternative design variations, specialized experiences and shared canonical content.

Execute the repository scaffolding and initialization locally.

Do not merely explain the recommended architecture. Create the directories, configuration files, registries, development scripts and initial working application structure.

Prioritize practical implementation, visual development, reusable content and rapid delivery over theoretical architecture or unnecessary infrastructure.

## 2. Project identity

- Repository: `in-good-paws`
- Umbrella brand: In Good Paws
- Tagline: A life shared with good dogs.
- Architecture: Federation-Ready Hybrid (D+)
- Initial deployment model: Single static deployment
- Long-term architecture: Federated ecosystem
- Initial frontend: HTML5, CSS3 and JavaScript
- Future application framework: Next.js where justified
- Future database: Supabase
- First working property: Memento Canis
- Second working property: The House of Boxer

The ecosystem celebrates dogs through personal portfolios, photography, stories, philosophy, community experiences, memorials, digital publications and future personalized tools.

## 3. Development-first execution directive

Inspect existing workspace files before creating or modifying anything.

Preserve all working HTML files, design references, photographs, videos, articles, configuration files and existing development work.

Create missing files and directories without overwriting valid existing implementations.

Do not restart working implementations simply to conform to a new organizational convention.

Make reasonable routine implementation decisions independently.

Implement related work in coherent batches.

Avoid repetitive audits, unnecessary approval checkpoints, excessive documentation and speculative backend development.

Do not create external repositories, deploy, publish, purchase services or configure external infrastructure unless separately authorized.

## 4. Architecture principles

Develop independently designed experiences while maintaining shared canonical content.

Distinguish the following architectural concepts:

**Property:** A distinct branded website or application.

**Theme:** A reusable visual design system.

**Variation:** An alternative presentation of an existing property.

**Experience:** A specialized feature or destination associated with a property.

**Module:** A reusable functional capability.

A property may have one primary theme, unlimited alternative variations and multiple specialized experiences.

A theme may be reused across multiple properties.

Do not duplicate dog biographies, photographs, articles, timelines or other canonical data between properties.

## 5. Repository structure

Generate the following repository structure.

Use meaningful initial files where appropriate. Empty future directories may contain `.gitkeep` files.

Do not generate fake completed applications or populate future properties with generic marketing templates.

```text
in-good-paws/
├── apps/
│   ├── portal/
│   ├── house-of-boxer/
│   ├── memento-canis/
│   ├── goodest-company/
│   ├── neighborhood-hound/
│   ├── barkhaus/
│   ├── slobber-society/
│   ├── leash-library/
│   ├── good-dog-gazette/
│   └── pack-ops/
│
├── themes/
│   ├── noble-beasts/
│   ├── canine-riot/
│   ├── memento-canis/
│   ├── pack-collective/
│   ├── evergreen-estate/
│   ├── good-dog-gazette/
│   ├── pack-field-notes/
│   ├── velvet-leash-society/
│   ├── canine-almanac/
│   ├── barkhaus/
│   ├── paws-and-provisions/
│   ├── leash-library/
│   ├── canine-cosmos/
│   ├── neighborhood-hound/
│   ├── dogfather-files/
│   ├── urban-pack/
│   ├── road-dog-chronicles/
│   ├── pack-ops/
│   ├── canine-carnival/
│   └── goodest-company/
│
├── shared/
│   ├── components/
│   │   ├── navigation/
│   │   ├── dog-profiles/
│   │   ├── editorial/
│   │   ├── galleries/
│   │   ├── timelines/
│   │   ├── memorials/
│   │   ├── collections/
│   │   ├── search/
│   │   └── ecosystem-switcher/
│   ├── data/
│   │   ├── dogs.json
│   │   ├── stories.json
│   │   ├── media.json
│   │   ├── timelines.json
│   │   ├── collections.json
│   │   └── tributes.json
│   ├── assets/
│   │   ├── dogs/
│   │   ├── photography/
│   │   ├── videos/
│   │   ├── editorial/
│   │   ├── memorials/
│   │   ├── branding/
│   │   ├── icons/
│   │   ├── fonts/
│   │   └── textures/
│   └── utilities/
│
├── registries/
│   ├── properties.json
│   ├── themes.json
│   ├── variations.json
│   ├── experiences.json
│   ├── navigation.json
│   └── modules.json
│
├── schemas/
│   ├── dog.schema.json
│   ├── story.schema.json
│   ├── media.schema.json
│   ├── timeline.schema.json
│   └── property.schema.json
│
├── design-concepts/
│   ├── originals/
│   ├── revisions/
│   └── README.md
│
├── scripts/
│   ├── scaffold.ps1
│   ├── build.mjs
│   ├── dev.mjs
│   ├── validate.mjs
│   └── generate-sitemap.mjs
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── BRAND-ECOSYSTEM.md
│   ├── DEVELOPMENT-ROADMAP.md
│   └── DESIGN-REGISTRY.md
│
├── tests/
├── dist/
├── package.json
├── vercel.json
├── README.md
├── AGENTS.md
├── PROJECT_STATUS.md
├── TASKS.md
├── .editorconfig
└── .gitignore
```

The `dist/` directory is generated output and must not become a second editable source of truth.

## 6. Standard property structure

Each property should support the following internal structure, populated only as required:

```text
apps/[property-slug]/
├── index.html
├── pages/
├── dogs/
├── variations/
│   └── [theme-slug]/
│       └── index.html
├── experiences/
│   └── [experience-slug]/
│       └── index.html
├── components/
├── templates/
├── css/
├── js/
├── property.json
└── README.md
```

Keep property-specific components within the property.

Move functionality into shared components only when there is a genuine reuse opportunity.

## 7. Property registry

Initialize the following properties:

| Property | Slug | Primary theme | Theme ID |
|---|---|---|---|
| In Good Paws | portal | Pack Collective | 04 |
| The House of Boxer | house-of-boxer | Canine Riot | 02 |
| Memento Canis | memento-canis | Memento Canis | 03 |
| The Goodest Company | goodest-company | Modern Community Editorial | 20 |
| The Neighborhood Hound | neighborhood-hound | Neighborhood Hound | 14 |
| The Barkhaus | barkhaus | Art Deco Social Club | 10 |
| The Slobber Society | slobber-society | Velvet Leash Society | 08 |
| The Leash Library | leash-library | Dark Academia | 12 |
| The Good Dog Gazette | good-dog-gazette | Retro Americana | 06 |
| Pack Ops | pack-ops | Tactical Operator | 18 |

Pack Ops is a future authenticated workspace, not an additional mandatory public-facing brand.

Include stable property IDs, names, descriptions, taglines, public routes, primary themes, development statuses, variation relationships and experience relationships.

## 8. Design theme registry

Create `registries/themes.json` containing all 20 established visual design themes:

01. Noble Beasts — Heritage Editorial
02. Canine Riot — Neo-Brutalist Jester
03. Memento Canis — Cinematic Editorial
04. Pack Collective — Community Platform
05. Evergreen Estate — Botanical Heritage
06. Good Dog Gazette — Retro Americana
07. Pack Field Notes — Analog Scrapbook
08. Velvet Leash Society — Dark Luxury
09. Canine Almanac — Seasonal Editorial
10. Barkhaus — Art Deco Social Club
11. Paws & Provisions — Rustic Lifestyle
12. Leash Library — Dark Academia
13. Canine Cosmos — Cosmic Surrealism
14. Neighborhood Hound — Community Discovery
15. Dogfather Files — Noir Detective
16. Urban Pack — Street Art & Graffiti
17. Road Dog Chronicles — Travel & Adventure
18. Pack Ops — Tactical Operator
19. Canine Carnival — Vintage Circus & Jester
20. Goodest Company — Modern Community Editorial

Each registry entry should include:

- Stable ID
- Name
- Slug
- Design direction
- Reference image path
- Associated properties
- Implementation status

Store design tokens and reusable theme styles within the corresponding theme directory when implementation begins.

Do not invent missing design assets.

## 9. Design asset management

Preserve the established design reference filenames:

```text
in-good-paws-01-noble-beasts.png
in-good-paws-02-canine-riot.png
in-good-paws-03-memento-canis.png
in-good-paws-04-pack-collective.png
in-good-paws-05-evergreen-estate.png
in-good-paws-06-good-dog-gazette.png
in-good-paws-07-pack-field-notes.png
in-good-paws-08-velvet-leash-society.png
in-good-paws-09-canine-almanac.png
in-good-paws-10-barkhaus.png
in-good-paws-11-paws-and-provisions.png
in-good-paws-12-leash-library.png
in-good-paws-13-canine-cosmos.png
in-good-paws-14-neighborhood-hound.png
in-good-paws-15-dogfather-files.png
in-good-paws-16-urban-pack.png
in-good-paws-17-road-dog-chronicles.png
in-good-paws-18-pack-ops.png
in-good-paws-19-canine-carnival.png
in-good-paws-20-goodest-company.png
```

Inspect the workspace for these files.

Preserve revised versions of Pack Ops and The Goodest Company where available.

Do not delete original assets. Record preferred reference versions in the theme registry.

Use the generated visual references as design specifications, not as flattened webpage backgrounds.

## 10. Variation architecture

Initialize the following proposed variation relationships.

### In Good Paws

Primary: Pack Collective

Variations:

- Noble Beasts
- Evergreen Estate

### The House of Boxer

Primary: Canine Riot

Variations:

- Noble Beasts
- Dogfather Files
- Urban Pack
- Pack Ops

### Memento Canis

Primary: Cinematic Editorial

Variations:

- Canine Cosmos
- Pack Field Notes
- Evergreen Estate

### The Goodest Company

Primary: Modern Community Editorial

Variations:

- Urban Pack
- Canine Carnival

### The Neighborhood Hound

Primary: Community Discovery

Variations:

- Road Dog Chronicles
- Good Dog Gazette

### The Barkhaus

Primary: Art Deco

Variations:

- Canine Carnival
- Urban Pack

### The Slobber Society

Primary: Velvet Leash Society

Variations:

- Pack Ops
- Noble Beasts
- Barkhaus

### The Leash Library

Primary: Dark Academia

Variations:

- Memento Canis
- Canine Almanac

### The Good Dog Gazette

Primary: Retro Americana

Variations:

- Canine Almanac
- Paws & Provisions
- Pack Field Notes

Record relationships in `registries/variations.json`.

A variation directory may be reserved without representing a completed implementation.

Do not generate all alternative websites in this initialization batch.

## 11. Specialized experiences

Register the following proposed experiences:

| Experience | Associated property | Purpose |
|---|---|---|
| The Dogfather Files | House of Boxer | Humorous canine dossiers |
| The Usual Mutts | House of Boxer | Humor and canine mischief |
| Hall of Nonsense | House of Boxer | Funny media and adventures |
| Urban Pack | House of Boxer / Goodest Company | Photography and creative social content |
| All the Good Dogs | Goodest Company | Public dog directory |
| The Forever Pack | Memento Canis | Memorial collection |
| The Hound Map | Neighborhood Hound | Dog-friendly location discovery |
| Road Dog Chronicles | Neighborhood Hound | Travel and adventure |
| The Boxer Room | Barkhaus | Boxer community |
| The Watering Bowl | Barkhaus | General discussions |
| The Good Dog Studio | Slobber Society | Creative tools and keepsakes |
| Memory Vault | Slobber Society | Private archives |
| The Dogs That Made Me | Leash Library | Personal essays |
| Four-Legged Philosophers | Leash Library | Philosophical writing |
| Canine Almanac | Good Dog Gazette | Seasonal editorial editions |
| Paws & Provisions | Good Dog Gazette | Lifestyle editorial |
| Pack Command Center | Pack Ops | Future member workspace |

Record these in `registries/experiences.json`.

Do not duplicate an experience's underlying content or functionality merely because it appears within multiple properties.

## 12. Canonical dog registry

Initialize `shared/data/dogs.json` with the following established profile identities:

- Hercules — Chief Chaos Officer
- Ginger — Her Majesty, the Household Magistrate
- Coco — The Gentle Soul
- Brutus — The Guardian
- Cookie — The Original Gangster

Use stable IDs and slugs.

Support:

- Name
- Breed
- Biography
- Life status
- Editorial title
- Tagline
- Nicknames
- Personality traits
- Favorite activities
- Birth date
- Adoption date
- Death date
- Photography
- Videos
- Associated stories
- Timeline events
- Relationships
- Memorial content

Preserve existing verified dog profile information if found in the workspace.

Do not fabricate dates, biographies, personality traits, breed information, life status or relationships.

Use nullable values and empty collections for missing information.

Creative titles must be distinguishable from factual profile information.

Do not represent generated reference portraits as authentic photographs of actual dogs.

## 13. Editorial content registry

Initialize the story registry with the following original article sources:

- I Lost A Friend Today: Tribute To A Dog
  - https://fthustler.wordpress.com/2020/10/12/tribute-to-a-dog/

- I Lost Another Friend Today
  - https://fthustler.wordpress.com/2021/09/28/i-lost-another-friend-today/

- The Loss of Another Four-Legged Friend's Love
  - https://fthustler.wordpress.com/2021/11/18/the-loss-of-another-dogs-love/

- Dogs Are Man's Best Wingman
  - https://fthustler.wordpress.com/2019/12/18/dogs-are-mans-best-wingman/

Additional content discovery sources:

- https://fthustler.wordpress.com/category/personal/family/
- https://fthustler.wordpress.com/tag/brutus-the-boxer/
- https://fthustler.wordpress.com/tag/coco-the-white-boxer/

Preserve original publication titles, dates, source URLs and authorship where verified.

Import article bodies only when available and authorized.

Maintain relationships between stories, dogs, collections, media and properties.

## 14. Navigation registry

Initialize property-specific navigation in `registries/navigation.json`.

### In Good Paws

- The Dogs
- Read & Explore
- Community
- Galleries
- Remember
- Membership

### House of Boxer

- The Pack
- The Chronicles
- Hall of Nonsense
- Gallery
- Timeline
- Legacy

### Memento Canis

- The Dogs
- Stories
- Gallery
- Timelines
- Remembrance
- The Collective

### Goodest Company

- Discover Dogs
- Collections
- Community
- Forever Pack
- Create
- My Pack

### Neighborhood Hound

- Explore Places
- Get Outside
- Pet Services
- Events
- Travel
- The Hound Map

### The Barkhaus

- Clubhouse
- The Rooms
- Clubs & Circles
- Social Calendar
- Showroom
- Members

### Slobber Society

- The Society
- My Pack
- Creative Studio
- Memory Vault
- Inner Circle
- Dog Life Tools

### Leash Library

- Collections
- Essays
- Reading Room
- Canine Wisdom
- Archives
- The Study

### Good Dog Gazette

- Latest Edition
- Stories
- Good Dog Files
- Adventures
- Lifestyle
- Archives

### Pack Ops

- Dashboard
- My Dogs
- Media
- Stories
- Calendar
- Tools
- Community
- Account

Support nested navigation, property-specific primary actions and a future global ecosystem switcher.

Only render functional destinations in production navigation.

## 15. Initial reference implementation

Memento Canis is the first working property.

Search for the existing Memento Canis `index.html` and the following visual reference:

`in-good-paws-03-memento-canis.png`

Preserve the existing homepage.

Place or integrate it within:

`apps/memento-canis/index.html`

Do not replace the existing design with a generic template.

Maintain its cinematic editorial identity, including:

- Dark charcoal backgrounds
- Warm ivory typography
- Bronze borders
- Photographic hero
- Asymmetric editorial cards
- Horizontal dog portfolio cards
- Memorial collections
- Responsive navigation

Ensure the initial application can be served through the local development server.

Register its existing functionality accurately.

Defer major redesign and secondary-page implementation to the next development batch.

## 16. Build and public routing

Implement a lightweight Node.js static build process.

Map property source directories into public-facing routes.

Examples:

```text
apps/portal/                      → /
apps/memento-canis/               → /memento-canis/
apps/house-of-boxer/               → /house-of-boxer/
apps/house-of-boxer/variations/
  dogfather-files/                → /house-of-boxer/variations/dogfather-files/
apps/house-of-boxer/experiences/
  dogfather-files/                → /house-of-boxer/experiences/dogfather-files/
```

Copy required shared assets and build outputs into `dist/`.

Keep local development and production routing consistent.

Generate working relative or root-aware asset references.

Do not expose internal source directories, private files or draft registries unnecessarily.

Do not include unimplemented properties in the public sitemap.

Prevent experimental design variations from creating unnecessary duplicate indexed content. Use appropriate canonical URLs or `noindex` directives.

## 17. Development tooling

Create the following npm commands:

```text
npm run dev
npm run build
npm run preview
npm run validate
npm run check
```

Use lightweight dependencies only when materially necessary.

The validation script should check:

- Valid JSON registries
- Unique canonical IDs
- Valid property and theme relationships
- Referenced file existence
- Implemented public route consistency
- Broken internal links in built pages

Distinguish missing optional future assets from actual build failures.

Generate a Vercel-compatible static hosting configuration.

Do not create or deploy a Vercel project during initialization.

## 18. PowerShell scaffolding

Create `scripts/scaffold.ps1`.

The script must:

- Be safe to rerun.
- Detect the current repository root.
- Create missing directories.
- Preserve existing files.
- Avoid overwriting populated files.
- Report what was created and what was preserved.
- Avoid external downloads or infrastructure changes unless explicitly requested.

Execute the script locally where supported.

Use PowerShell-compatible paths.

Do not require Bash, WSL or Unix-only shell commands.

## 19. Development roadmap

Record the following roadmap:

Phase 00 — Repository foundation

Phase 01 — Memento Canis reference implementation

Phase 02 — House of Boxer and In Good Paws portal

Phase 03 — Leash Library and Good Dog Gazette

Phase 04 — Additional property and design variation prototypes

Phase 05 — Public editorial launch

Phase 06 — Shared platform activation

Phase 07 — Community and product activation

Phase 08 — Progressive federation

Phase 09 — Premium experiences and creative tools

For the current batch, complete Phase 00 and preserve the existing work toward Phase 01.

Do not implement future phases automatically.

## 20. Future federation requirements

Preserve the ability to convert individual properties into independently deployable applications.

Use stable IDs, portable JSON data structures, defined application boundaries and predictable asset references.

Do not establish separate databases, authentication systems or redundant media libraries.

Do not implement Supabase, billing, production APIs, microservices, Turborepo or complex workspace infrastructure during initial scaffolding unless already required by an existing working application.

Introduce those capabilities only when actual product functionality requires them.

## 21. Documentation

Create concise and useful project documentation.

`README.md`:
- Project overview
- Architecture
- Local development commands
- Property directory
- Development status

`AGENTS.md`:
- Development-first execution rules
- Canonical data requirements
- Asset preservation
- Design fidelity
- Implementation conventions

`PROJECT_STATUS.md`:
- Existing functionality
- Completed initialization work
- Missing assets
- Current blockers
- Next development batch

`TASKS.md`:
- Prioritized actionable implementation tasks

Avoid generating redundant architecture documents or excessive administrative artifacts.

## 22. Acceptance criteria

The initialization batch is complete when:

1. The D+ repository structure exists.
2. Existing working files and visual assets are preserved.
3. All properties and 20 design themes are registered.
4. Property variations and specialized experiences are registered.
5. Canonical dog, story, media and timeline registries exist.
6. The PowerShell scaffolding script is reusable.
7. The static development and build commands work.
8. The existing Memento Canis homepage is accessible if its source file is present.
9. The generated build passes relevant validation checks.
10. Future properties are accurately marked as planned rather than falsely completed.
11. No unnecessary production backend infrastructure has been introduced.
12. No external deployment or repository mutation has occurred.

## 23. Execution and final report

Proceed with the complete local repository initialization immediately.

Run the required build and validation checks.

Fix actual initialization errors.

At completion, provide one concise report containing:

- Repository location
- Files and directories created
- Existing files preserved
- Registries initialized
- Working application routes
- Build and validation results
- Missing source assets or blockers
- Recommended next development batch

Do not stop after producing another architecture proposal.

The next development batch should complete the Memento Canis property using its existing homepage and design reference.

**Build freely at the presentation layer. Consolidate at the data layer. Federate at the application layer when justified.**