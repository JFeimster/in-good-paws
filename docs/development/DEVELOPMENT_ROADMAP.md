# In Good Paws — Development Roadmap

**Revision:** 3.0 · 2026-12-11  
**Repository:** [JFeimster/in-good-paws](https://github.com/JFeimster/in-good-paws)  
**Companion:** `DEVELOPMENT_PROMPTS.md`  
**Purpose:** A development sequence and coordination reference, not authorization to execute changes.

## 1. Direction

Complete the existing core properties, develop four additional House of Boxer editions, and then build the In Good Paws portal as the umbrella gateway. Keep the personal archive central: a life shared with good dogs, not merely a memorial site or a collection of templates.

| Phase | Scope | Planning status |
|---|---|---|
| 01 | Shared foundation | Established in historical project records |
| 02 | House of Boxer, Memento Canis, The Goodest Company | In development / completion to be verified |
| 03 | Four House of Boxer variations | Next major phase |
| 04 | In Good Paws portal | After Phase 03 integration |
| 05 | Remaining properties | Deferred |
| 06 | Expanded interactive experiences | Deferred; selected features may ship earlier |
| 07 | Production and growth | Separately authorized |

**Source distinction:** The December 7 knowledge files describe the historical approved baseline `89203206b8830d8549d075578fae913e00b65b64`. They are not a live inventory of current main. Subsequent project conversations reference House of Boxer release `432ac26` and separate Goodest Company development. Neither reference is an instruction to reset the repository. This roadmap does not verify current commits, files, builds, or release status. Start each implementation batch from the current authorized source.

## 2. Architecture and non-negotiables

Retain the Federation-Ready Hybrid (D+) architecture: one repository, independent property presentation, shared canonical content and assets, static Node.js build. A property is a destination; a theme is a visual language; a variation is an alternative presentation of a property; an experience is a specialized feature; a module is reusable behavior.

| Existing source | Responsibility |
|---|---|
| `AGENTS.md`, `README.md` | Development guidance and commands |
| `apps/house-of-boxer/`, `apps/memento-canis/`, `apps/goodest-company/` | Existing property source or scaffold; verify current contents |
| `shared/data/dogs.json`, `stories.json`, `media.json` | Canonical family records and content |
| `shared/assets/`, `shared/components/` | Approved assets and reusable behavior |
| `registries/properties.json`, `themes.json`, `variations.json`, `navigation.json`, `experiences.json` | IDs, routes, assignments, discovery and status |
| `schemas/` | Existing data contracts |
| `scripts/build.mjs`, `scripts/dev.mjs`, `scripts/validate.mjs` | Build, preview and validation |
| `dist/` | Generated output only; never edit directly |

- Canonical family order: Hercules, Ginger, Coco, Brutus, Cookie (except intentional sorts and chronological views).
- Preserve actual photographs, original articles, captions, video aspect ratios, provenance, privacy and verified facts. Leave uncertain facts unset. Do not turn fictional roles or generated art into biographical records.
- Reuse data and functional modules, not identical page layouts. No new database, framework, repository, authentication, billing, or hosting infrastructure for Phases 03–04.
- Existing registered IDs, routes and reference selections override proposed paths in this document. Do not silently resolve contradictions.
- Inspect current main before work. Never reset to a historical commit, force-push, overwrite unrelated files or revive discarded changes.
- Direct-to-main is the owner's preferred workflow for explicitly authorized remote source changes. No routine PR, branch or pre-push review ritual. Local-only requests do not authorize pushes; deployment and other external actions require their own authorization.
- Do not regenerate paid artwork without explicit authorization. Reuse verified existing artwork and actual photographs first.

## 3. Phase 01 — Shared foundation

**Goal:** Preserve the working architecture, not rebuild it.

Historical foundation includes shared registries, dog/story/media content, gallery behavior, static rendering, local preview and validation. Verify only the portions needed for the next batch. Fix a foundation issue only if it materially blocks delivery and the change is in scope.

## 4. Phase 02 — Complete core properties

| Thread | Property | Theme / reference | Completion focus |
|---|---|---|---|
| 02A | House of Boxer | 02 Canine Riot | Distinct page layouts, navigation, family archive, humorous experiences, responsive visual finish |
| 02B | Memento Canis | 03 Cinematic Editorial | Photographic portfolios, original stories, thoughtful remembrance, coherent editorial navigation |
| 02C | The Goodest Company | 20 Modern Community Editorial | Reference-driven homepage, dog discovery and community-oriented static prototypes |

Continue existing threads where possible. The Goodest Company thread owns `apps/goodest-company/` and its reported Batch 03 coordination of `scripts/build.mjs` and `scripts/dev.mjs`; confirm whether that work has finished before assigning those scripts elsewhere. Do not disturb the root routing or approved property routes.

**Exit:** The owner is satisfied with the core property scope needed for expansion; relevant builds and routes are verified; outstanding work is recorded. Do not turn optional content imports or missing family dates into blockers. If unfinished work affects Phase 03 shared integration, resolve that dependency before beginning the affected changes. Unrelated local design planning may proceed independently.

## 5. Phase 03 — Four House of Boxer variations

**Goal:** Five editions of one family archive, including the existing Canine Riot. Each has a genuinely different editorial concept, visual composition, page structure and signature experience. No duplicate canonical family records.

| Edition | Theme | Proposed route (verify registry) | Editorial direction |
|---|---|---|---|
| Canine Riot (existing) | 02 | `/house-of-boxer/` | Neo-Brutalist Jester; preserve original |
| Noble Beasts | 01 | `/house-of-boxer/noble-beasts/` | Heritage Editorial; noble houses, portraits, chronicles |
| Dogfather Files | 15 | `/house-of-boxer/dogfather-files/` | Noir Detective; comic dossiers and household mysteries |
| Urban Pack | 16 | `/house-of-boxer/urban-pack/` | Street Art & Graffiti; zines, memes, posters |
| Pack Ops | 18 | `/house-of-boxer/pack-ops/` | Tactical Operator; satirical command and mission files |

Original theme references are indexed in `DESIGN_SYSTEM.md` and `registries/themes.json`. Inspect the actual images before implementing. For Theme 18, verify the owner-selected revised reference rather than using a conflicting-number composite. Pack Ops here is an edition of House of Boxer, **not** the future independent Pack Ops property.

### Batches and ownership

| Batch | Deliverable | Owner |
|---|---|---|
| 03.0 | Confirm variation IDs, routes, source boundaries, references and integration needs | HQ / integration coordinator |
| 03.1 / 03A | Noble Beasts homepage, then core pages | Noble Beasts thread |
| 03.2 / 03B | Dogfather Files homepage, then core pages | Dogfather Files thread |
| 03.3 / 03C | Urban Pack homepage, then core pages | Urban Pack thread |
| 03.4 / 03D | Pack Ops homepage, then core pages | Pack Ops variation thread |
| 03.5 | Edition selector, cross-edition links and shared integration | Integration coordinator |
| 03.6 | Signature experiences and approved supplemental artwork | Edition threads; coordinator integrates shared pieces |
| 03.7 | Build, responsive, content and regression verification | Integration coordinator |

### Edition delivery standard

Each edition should deliver a complete, navigable static experience with a distinctive homepage, pack index, five dog portfolios, original stories and detail pages, media discovery, remembrance links or pages, and at least one theme-specific experience. Design the actual pages for their purpose; do not repeat the homepage under different URLs. Use existing records to generate pages and link relationships. Omit unsupported sections rather than fill them with invented memories. Proposed page labels and fictional editorial copy are flexible.

**Parallel development:** Run 03A–03D independently after 03.0 establishes disjoint source boundaries. Serialize changes to shared registries, build scripts, schemas, canonical content, root routing and shared modules. The coordinator should check latest main and pending work immediately before any authorized shared change. Keep local edits isolated; do not work concurrently in the same dirty checkout. Merge only the authorized path-level changes into the latest source. Stop on conflicts rather than discarding another thread's work.

**Exit:** Four editions work alongside Canine Riot, links and selector resolve, canonical records are reused, factual and fictional content are distinguishable, no unrelated routes regress, and owner has a working local preview or clearly documented validation limitation. Phase 04 may be designed earlier, but its final integration depends on this route inventory.

## 6. Phase 04 — In Good Paws portal

**Goal:** Central discovery and navigation across the ecosystem. Theme 04 — Pack Collective. The portal is an editorial gateway, not a replacement for the individual properties or a generic SaaS dashboard.

### Proposed page inventory

| Page | Function |
|---|---|
| Home | Umbrella brand, featured properties, original pack and editorial highlights |
| Explore | Discover available properties and House of Boxer editions |
| The Pack | Canonical dog index, with links to relevant property portfolios |
| Stories | Cross-property discovery of original articles |
| Gallery | Photography, video and labeled creative collections |
| Experiences | Discover implemented experiences and curated collections |
| Remembrance | Respectful gateway to Memento Canis and existing tributes |
| Community | Gateway to The Goodest Company and its actual available features |
| About | Purpose and philosophy of In Good Paws |
| Search | Static discovery across public eligible records and destinations |

### Batches

| Batch | Deliverable |
|---|---|
| 04.0 | Verify portal property ID, root route, Theme 04 reference, ownership and registry contracts |
| 04.1 | Build reference-driven homepage and responsive visual identity |
| 04.2 | Property/edition discovery and cross-property entry points |
| 04.3 | Pack, stories, gallery and remembrance discovery |
| 04.4 | Experiences, community gateway and About |
| 04.5 | Static search and filtering over eligible content |
| 04.6 | Cross-property navigation, shared metadata and canonical URL handling |
| 04.7 | Full ecosystem validation and local review |

### Portal principles

Generate discovery from existing registries, not a second hard-coded inventory. Respect implementation and publication status independently. Do not link planned destinations as if live; show clearly labeled previews or coming-soon entries only where appropriate. Keep direct existing property routes intact. Reuse authentic photographs and approved art; preserve privacy exclusions. Prefer build-time search indexing and lightweight client-side filtering. No new backend required.

**Exit:** The portal is locally navigable; all listed available destinations resolve; existing property routes still work; search only exposes eligible public content; accessibility, responsive layouts, links and metadata are verified to the extent tools permit.

## 7. Phase 05 — Remaining independent properties (deferred)

Suggested sequence, not a commitment to develop all at once:

| Phase | Property | Primary theme | Role |
|---|---|---|---|
| 05A | Good Dog Gazette | 06 Retro Americana | Editorial publication |
| 05B | Leash Library | 12 Dark Academia | Essays and philosophy |
| 05C | Neighborhood Hound | 14 Community Discovery | Dog-friendly discovery and travel |
| 05D | Barkhaus | 10 Art Deco Social Club | Social club |
| 05E | Slobber Society | 08 Velvet Leash Society | Premium experiences |
| 05F | Pack Ops | 18 Tactical Operator | Independent future private workspace |

Keep separate scope and identity for each. A future property should register with the portal rather than require rebuilding it.

## 8. Phase 06 — Expanded experiences (deferred)

Candidate experiences: Hall of Nonsense, Usual Mutts, Good Dog Studio, All the Good Dogs, Forever Pack, A Dog's Life, The Hound Map, character cards, meme generator, personality quiz, dog of the day, interactive timelines and digital scrapbook.

Historical records already mark Hall of Nonsense and Usual Mutts implemented, and distinguish existing remembrance pages from the fuller planned Forever Pack experience. Verify actual implementation before expanding or changing status. Reuse modules across appropriate properties, but preserve their editorial identities. Static content and read-only tools can ship in earlier phases. Persistent submissions, accounts, external map APIs, AI generation, moderation and billing require separate scoped decisions and authorization.

## 9. Phase 07 — Production and growth (deferred)

Production deployment and domains, SEO and structured metadata, sharing and downloadable assets, performance, accessibility, moderation, optional membership or commerce. Add operational systems only when a concrete feature requires them. No deployment implied by a successful local build or source commit.

## 10. Where to work

| Location | Role |
|---|---|
| Current HQ conversation | Roadmap, coordination, scope and major decisions |
| Existing Phase 02 conversations | Finish current properties |
| New `03 — Variation Coordination` conversation (or HQ) | One integration owner for shared changes |
| New `03A — Noble Beasts`, `03B — Dogfather Files`, `03C — Urban Pack`, `03D — Pack Ops` conversations | Dedicated edition development |
| New `04 — In Good Paws Portal` conversation | Portal development and final integration |
| Codex / local repository | Actual source editing, builds and browser tests when available |
| GitHub | Canonical implementation and commit history |
| Project knowledge | Durable decisions and continuity, not a competing source database |

All conversations belong to the same In Good Paws Project. Use one thread per major deliverable, not per commit. If a thread becomes too long, use the handoff prompt in `DEVELOPMENT_PROMPTS.md`.

## 11. Validation and reporting

Run the current repository's relevant commands; historical commands are `npm run build`, `npm run check`, `npm run dev`, and `npm run preview`. Verify desktop/intermediate/mobile at 1600, 1440, 1024, 950, 768 and 390 px when browser tools are available. Test navigation, asset loading, visual hierarchy, native video ratios, privacy exclusions and unrelated property routes. Do not assert visual fidelity from structural validation alone.

Historical Windows checkout and preview (verify current location/port first):

```powershell
cd "$env:USERPROFILE\OneDrive\Desktop\Sites\In Good Paws"
git pull --ff-only origin main
npm run check
$env:PORT = '3897'
npm run dev
```

Use the pull only for an appropriate, clean checkout; do not overwrite uncommitted work. Default dev port was 4173; port 3897 was used for historical previews. Rebuild/refresh an existing server rather than start a conflicting one. Report actual URLs only when verified; otherwise provide instructions, not a claimed running preview.

Each batch report: starting SHA, changed paths, delivered routes/features, actual test results, actual preview location or limitation, resulting commit SHA if authorized and committed, shared-file dependencies, remaining blockers, next recommended batch. Record untested claims explicitly.

## 12. Immediate next steps

1. Add this roadmap to Project knowledge if desired; keep the prompt library available for copying. No need to duplicate the four existing knowledge files.
2. Continue Phase 02 threads and confirm readiness for Phase 03.
3. Use prompt `03_VARIATION_COORDINATION` in HQ or a dedicated coordination thread. Establish boundaries without needless refactoring.
4. Open the four edition threads using their prompts and actual design references. Start with local homepage prototypes, then expand pages and integrate.
5. After edition integration, open the Phase 04 portal thread.

## Provenance and decisions

This revision is based on `PROJECT_MASTER.md`, `DESIGN_SYSTEM.md`, `PERSONAL_ARCHIVE.md`, `DEVELOPMENT_HANDOFF.md` (December 7), and the December 11 roadmap/coordination conversation. Phase 03 (four variations) and Phase 04 (portal) are the owner's requested sequence. Batch numbering, route candidates, page inventories, fictional editorial concepts, thread boundaries and later-phase ordering are recommendations. Current registry assignments and asset existence must be verified before implementing. No repository or external resource was modified to create this document.
