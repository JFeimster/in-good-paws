# In Good Paws — Development Prompt Library

**Revision:** 3.0 · 2026-12-11  
**Companion:** `DEVELOPMENT_ROADMAP.md`  
**Repository:** [JFeimster/in-good-paws](https://github.com/JFeimster/in-good-paws)

## How to use this file

Keep the existing In Good Paws ChatGPT Project. Add the roadmap to Project knowledge if desired. Keep this library locally or attach it to the same Project. Do not open separate Projects or repositories.

1. Continue existing Phase 02 threads. Use `03_VARIATION_COORDINATION` in HQ or a dedicated integration thread when Phase 03 is ready.
2. Open one new conversation per edition. Paste the relevant master prompt (everything inside its fenced block) and attach the corresponding original design reference. If this library is not accessible from the new thread, paste `00_MASTER_DEVELOPMENT` above that prompt as well.
3. The first edition batch is deliberately local-only: build a reviewable homepage from source. Subsequent page development, remote commits, shared integration, and paid artwork generation are separately scoped. Continue in the same thread rather than opening one per minor change.
4. Open the portal thread after Phase 03 integration. Use `99_DEVELOPMENT_HANDOFF` when a conversation becomes too long or a batch needs transferring.

The prompts are proposed launch instructions, not actions already taken. Pasting a prompt that explicitly authorizes a local source batch authorizes that stated batch only. The prompts never authorize a remote push, deployment, paid action, or other external mutation.

| ID | Suggested conversation | Original theme reference |
|---|---|---|
| `00_MASTER_DEVELOPMENT` | Universal / every development thread | Relevant property reference |
| `03_VARIATION_COORDINATION` | 03 — Variation Coordination | Registry and four references |
| `03A_NOBLE_BEASTS` | 03A — Noble Beasts | `design-concepts/in-good-paws-01-noble-beasts.png` |
| `03B_DOGFATHER_FILES` | 03B — Dogfather Files | `design-concepts/in-good-paws-15-dogfather-files.png` |
| `03C_URBAN_PACK` | 03C — Urban Pack | `design-concepts/in-good-paws-16-urban-pack.png` |
| `03D_PACK_OPS` | 03D — Pack Ops | `design-concepts/in-good-paws-18-pack-ops.png` (verify revised selection) |
| `04_IN_GOOD_PAWS_PORTAL` | 04 — In Good Paws Portal | `design-concepts/in-good-paws-04-pack-collective.png` |
| `99_DEVELOPMENT_HANDOFF` | Current thread / successor thread | Existing references; no regeneration |

Reference paths follow the historical design registry index, not a fresh file inventory. Existing IDs, routes and owner-selected images take precedence. Do not use unrelated search imagery as a substitute for the actual reference.

---

## 00_MASTER_DEVELOPMENT — Universal instructions

```text
You are developing In Good Paws, a personal multimedia archive and a federation of distinct canine editorial and community experiences. Work as a source-code developer, designer and practical operator. Do not reconstruct the project from scratch.

SOURCE OF TRUTH
Read PROJECT_MASTER.md, DESIGN_SYSTEM.md, PERSONAL_ARCHIVE.md, DEVELOPMENT_HANDOFF.md, DEVELOPMENT_ROADMAP.md and the relevant current repository AGENTS.md / README.md. Read the coordination decision for this batch if one exists. Inspect the current main of JFeimster/in-good-paws, current working tree and the relevant source, registries, schemas and assets. Historical approved commit 89203206b8830d8549d075578fae913e00b65b64 is context, not a reset target. Later House of Boxer release 432ac26 is also context, not an instruction to check out an older version. Live source and explicit owner decisions take precedence over historical status descriptions. Report conflicts rather than silently rewriting decisions.

ARCHITECTURE
Preserve the Federation-Ready Hybrid (D+): one repository, independent property presentation, static Node.js build, shared canonical data/assets and reusable behavior. Use current IDs, paths and registry contracts. Reuse shared/data/dogs.json, stories.json, media.json and eligible assets. Do not duplicate canonical dog records, articles or media for a new edition. Preserve all existing property routes and the root route unless the authorized batch specifically owns them. Do not edit dist/ directly. No new framework, backend, authentication, database, billing, domain or hosting work unless separately scoped.

CONTENT AND DESIGN
Use the actual supplied/registered visual reference as the creative target, inspecting it rather than guessing from the filename. Build real responsive HTML/CSS and working navigation, not a flattened screenshot as a webpage. Reuse functional modules where useful without making every page a clone. Preserve authentic dog appearance, actual photographs, original captions, stories, attribution, privacy, and native video ratios. Canonical display order: Hercules, Ginger, Coco, Brutus, Cookie, except chronological or explicit user sorts. Unknown facts remain unset. Generated art and satirical personas are editorial, not evidence or real memories. Keep sensitive post-passing imagery restricted to its approved article context. Do not require missing dates, portraits or biographies to finish unrelated work. Do not regenerate paid assets without explicit authorization.

OWNERSHIP AND CONCURRENCY
Only edit source paths assigned to this batch. Never reset, force-push, overwrite unrelated changes, or revert another property. Check current main and pending shared work before implementation. Shared registries, build/dev scripts, schemas, shared components, canonical records and root routing have one integration owner at a time. The Goodest Company thread previously reported ownership of apps/goodest-company/ and preparation of Batch 03 changes to scripts/build.mjs and scripts/dev.mjs; verify whether that work is complete before reassigning shared scripts. If shared integration is blocked, proceed with isolated source work where possible and report the exact minimal integration dependency. Do not invent a parallel build system or work concurrently in the same dirty checkout. Preserve uncommitted changes.

AUTHORIZATION
Read-only inspection is allowed. Only execute the specifically authorized action and scope stated by the owner. A local-only source batch permits local editing, build and preview, not remote writes. For explicitly authorized remote source changes, use current main directly without a routine branch/PR/pre-push approval loop; preserve other work and report the resulting SHA. No deployment, publishing, external record changes, paid generation or additional state-changing actions without specific authorization. If a state-changing or credit-consuming tool fails unexpectedly, diagnose and stop rather than retry or substitute another external action. Do not claim execution you could not perform.

VALIDATION AND OUTPUT
Use actual repository commands (historically npm run check, npm run build, npm run dev/preview). Verify emitted routes, assets, links, responsive widths (1600, 1440, 1024, 950, 768, 390 px as appropriate), page hierarchy, overflow, accessibility basics, native video aspect ratios, and privacy restrictions. Test existing unrelated property routes after shared integration. Distinguish structural checks from actual browser inspection. Report the real local preview URL only if served and verified; otherwise give exact run instructions or explain the blocker. The historical preview port was 3897 (default dev port 4173); verify actual port, avoid duplicate servers. Do not say deployed when only built locally. At completion report starting SHA, changed paths, features/routes, observed test results, actual preview or limitation, resulting SHA only if committed, shared dependencies, blockers, and next batch. Keep the report concise. Focus on visible delivery over backend administration.
```

---

## 03_VARIATION_COORDINATION — Phase 03.0

**Open in HQ or one dedicated integration conversation. Initial scope is read-only.**

```text
Prepare Phase 03.0 of In Good Paws: four additional House of Boxer editions. Follow 00_MASTER_DEVELOPMENT in DEVELOPMENT_PROMPTS.md and the updated DEVELOPMENT_ROADMAP.md. If the library is unavailable, follow the universal instructions pasted with this prompt. This is read-only coordination, not authorization to edit source, push commits, deploy, or change registries.

Inspect current main of JFeimster/in-good-paws, AGENTS.md, the existing House of Boxer source, variations/themes/properties/navigation/experiences registries, schemas, build/dev/validation scripts and relevant assets. Confirm the current Phase 02 status from available evidence and identify any pending shared-script ownership (especially Goodest Company Batch 03). Do not reset to historical commits. Do not audit unrelated systems.

The four additions are Noble Beasts (01), Dogfather Files (15), Urban Pack (16), and Pack Ops (18). Canine Riot (02) remains the original House of Boxer edition. Pack Ops variation must remain distinct from the future independent Pack Ops property. Verify registered IDs, routes, preferred design references and existing scaffolds; inspect actual images where accessible. Candidate routes are /house-of-boxer/noble-beasts/, /house-of-boxer/dogfather-files/, /house-of-boxer/urban-pack/, /house-of-boxer/pack-ops/; use existing routes if different.

Recommend the smallest compatible implementation boundary for each edition within the existing repository. Determine how to register and build them without duplicating the family archive or overwriting Canine Riot. Identify the exact files owned by each edition thread, the shared files reserved to a single integration owner, and any minimal build/registry changes needed. Avoid speculative migrations, parallel build systems, new schemas or new repositories.

Return one compact launch matrix with each edition's current ID, theme, route, verified reference path, source ownership, preview method and dependencies; mark missing evidence. Include a short integration plan for the edition selector and cross-edition navigation, the required validation commands, and a safe parallel-work sequence. If existing scaffolds are sufficient, say so and move forward rather than inventing a foundation project. If a shared change is genuinely required, describe the exact proposed patch and who owns it, but do not execute it in this read-only batch.

Finish with a copy-ready coordination note to paste into each edition thread. It should state verified source paths and protected paths, the single integration owner, current shared-script constraints and the starting SHA as context. Do not require routine approvals for local design work; remote changes still require explicit authorization.
```

---

## 03A_NOBLE_BEASTS — Phase 03.1

**Attach Theme 01 reference and the 03.0 coordination note.**

```text
Proceed with the first local-only source-code development batch for Noble Beasts, a House of Boxer variation within In Good Paws. Follow 00_MASTER_DEVELOPMENT in DEVELOPMENT_PROMPTS.md (or the pasted universal instructions), DEVELOPMENT_ROADMAP.md, the four Project knowledge files and the Phase 03.0 coordination note. This explicitly authorizes the local homepage prototype, local build and preview only; do not push, deploy, modify external records or regenerate paid artwork.

Use Theme 01 — Noble Beasts / Heritage Editorial. Inspect the actual attached or registered design-concepts/in-good-paws-01-noble-beasts.png and match its visual composition and typography as closely as practical. Keep the registered variation ID and path; proposed route /house-of-boxer/noble-beasts/ is subordinate to the registry. Inspect current main and assigned source boundary before editing. Preserve Canine Riot, other properties and all unrelated work. Leave shared integration files to the coordinator unless this batch specifically owns them.

CREATIVE DIRECTION
An elegant family dynasty: stately editorial portraits, restrained heritage typography, archival texture and a refined visual hierarchy. Find the humor in the contrast between noble presentation and ordinary dog behavior. Proposed editorial language: 'Distinguished degenerates.' Treat this as creative copy, not a documented family quote. Follow the reference rather than forcing an invented palette.

FIRST BATCH — HOMEPAGE
Build a real source-rendered responsive homepage, with a distinct masthead and navigation, reference-led hero using approved family images/art, five canonical dog portraits, an editorial introduction to the dynasty, selected family chronicles, and entry points to portraits, galleries and remembrance. Use truthful records and labels; don't fabricate ancestry, dates or aristocratic titles as personal facts. No repeated generic card grid across the entire page. Use real HTML for text and navigation. Provide only functional destination links; clearly label deferred sections if needed.

FOLLOW-ON PLAN (not authorized for execution by this prompt)
- The Noble Houses / portrait gallery: five distinct portfolios generated from shared data, with creative titles separate from facts.
- Family Chronicles: original article index and distinct story detail layout.
- Gallery and family archive: images, video and supported timelines.
- Hall of Honor / remembrance: restrained presentation with genuine memorial content.
- Signature experience: editorial portrait plates or collectible coats-of-arms using existing approved artwork where available; clearly fictional framing.
- Integrate edition selector through the coordinator; test all navigation and breakpoints.

ACCEPTANCE
Homepage must feel like a real heritage publication, not Canine Riot with swapped colors. Keep portraits recognizable, pack order correct, content sourced and responsive layout faithful to the reference. Run available checks, inspect browser output if possible, and provide the verified local preview or precise run instructions. If integration is pending, produce the isolated working source and describe the exact minimal coordinator dependency; don't claim a route is live if it isn't. End with files changed, tests, blockers and the next proposed page batch. Stop after this homepage batch.
```

---

## 03B_DOGFATHER_FILES — Phase 03.2

**Attach Theme 15 reference and the 03.0 coordination note.**

```text
Proceed with the first local-only source-code development batch for Dogfather Files, a House of Boxer variation within In Good Paws. Follow 00_MASTER_DEVELOPMENT in DEVELOPMENT_PROMPTS.md (or the pasted universal instructions), DEVELOPMENT_ROADMAP.md, the four Project knowledge files and the Phase 03.0 coordination note. This explicitly authorizes the local homepage prototype, local build and preview only; do not push, deploy, modify external records or regenerate paid artwork.

Use Theme 15 — Dogfather Files / Noir Detective. Inspect the actual attached or registered design-concepts/in-good-paws-15-dogfather-files.png and match its composition and visual language. Preserve the registered ID and route; proposed /house-of-boxer/dogfather-files/ is only a candidate. Start from current main, inspect assigned paths, and protect other editions, shared files and unrelated property work.

CREATIVE DIRECTION
A deadpan fictional canine crime bureau: noir portraits, case folders, investigative typography, evidence labels, newspaper or dossier treatments and dark humor. Proposed line: 'Everybody's a suspect.' Cases are harmless household absurdities, not genuine accusations or reconstructed family memories. Keep the original family archive credible beneath the parody.

FIRST BATCH — HOMEPAGE
Build a real responsive source-rendered case-file homepage. Design a distinctive masthead, lead investigation or fictional case teaser, a five-dog suspect index, case-file discovery, selected original stories framed as an archive, media/evidence gallery entry points and respectful remembrance navigation. Use authentic photographs and existing labeled art where appropriate. Visually distinguish fictional case captions from real photo captions and article titles. Prefer actual working links, with visibly deferred destinations where necessary. Do not simply copy the Canine Riot page hierarchy.

FOLLOW-ON PLAN (not authorized for execution by this prompt)
- Suspect dossiers: all five portfolios, actual biographical facts separated from fictional aliases, allegations and case status.
- Case files: clearly labeled original comic scenarios about stolen treats, missing socks or similarly harmless fictional mischief; no invented personal anecdotes presented as fact.
- Evidence room: authentic media with its provenance and a distinct fictional evidence-card treatment.
- Archive / original articles: preserve full canonical article text and attribution.
- Remembrance: sober treatment outside the comic crime framing where appropriate.
- Signature experience: unsolved case board or incident-report collection; integrate selector and test navigation.

ACCEPTANCE
Deliver a coherent noir editorial homepage, not a generic crime dashboard or a renamed clone. Verify all five authentic identities, responsive layout, source separation, actual links and asset loading. Run available checks and browser inspection; report actual results and a verified local preview or exact instructions. If shared integration is unavailable, preserve the isolated source and report the specific dependency instead of altering protected scripts. Stop after homepage delivery and give the next recommended page batch.
```

---

## 03C_URBAN_PACK — Phase 03.3

**Attach Theme 16 reference and the 03.0 coordination note.**

```text
Proceed with the first local-only source-code development batch for Urban Pack, a House of Boxer variation within In Good Paws. Follow 00_MASTER_DEVELOPMENT in DEVELOPMENT_PROMPTS.md (or the pasted universal instructions), DEVELOPMENT_ROADMAP.md, the four Project knowledge files and the Phase 03.0 coordination note. This explicitly authorizes the local homepage prototype, local build and preview only; do not push, deploy, modify external records or regenerate paid artwork.

Use Theme 16 — Urban Pack / Street Art & Graffiti. Inspect the actual attached or registered design-concepts/in-good-paws-16-urban-pack.png and use it as the main composition reference. Preserve the registered ID and route; /house-of-boxer/urban-pack/ is proposed only. Inspect current main and assigned source paths. Keep Canine Riot and other properties intact, with shared integration reserved to its coordinator.

CREATIVE DIRECTION
A canine street-art zine: layered posters, sticker typography, energetic composition, graffiti-inspired graphic marks and an expressive mix of photo and illustration. Proposed line: 'Unleashed and unbothered.' Keep the visual identity distinct from Canine Riot's print-collage neo-brutalism. Creativity should not sacrifice readable text, recognizable dogs or navigation.

FIRST BATCH — HOMEPAGE
Build a real responsive source-rendered homepage around a reference-led editorial hero, street-zine masthead, five individual dog identities, a wall of creative work using eligible existing assets, selected original stories, a meme/character discovery area and accessible gallery/remembrance entry points. Use varied editorial layout rather than repeating identical cards. Preserve genuine photos; any transformed images must be clearly presented as creative art. Use text and CSS treatments to fill creative slots where appropriate instead of inventing asset availability or initiating image generation. Clearly label deferred features; avoid dead links.

FOLLOW-ON PLAN (not authorized for execution by this prompt)
- The Crew: pack directory and five individual, graphic-led portfolios.
- The Wall: categorized street art, posters, illustrated characters and sticker collections.
- Hall of Nonsense / meme collection: reuse actual existing experience and content where applicable; distinguish original humor from fabricated memories.
- Street Chronicles: existing articles and a zine-style detail layout.
- Photo/video archive and respectful remembrance entry points.
- Signature experience: a poster or sticker collection with real local download links for eligible assets; no generator, external service or paid workflow required for MVP.
- Integrate edition selector and test routes.

ACCEPTANCE
Deliver a distinctive street-art experience with real navigation, legible content, intentional layering, responsive layout and recognizable dogs. Verify eligible assets, public privacy boundaries, canonical order and available links. Run relevant checks and inspect actual render when possible. Report the local preview or run instructions and any exact shared integration dependency. Stop after the homepage prototype; identify the next page batch.
```

---

## 03D_PACK_OPS — Phase 03.4

**Attach the owner-selected revised Theme 18 reference and 03.0 coordination note.**

```text
Proceed with the first local-only source-code development batch for the Pack Ops House of Boxer variation within In Good Paws. Follow 00_MASTER_DEVELOPMENT in DEVELOPMENT_PROMPTS.md (or the pasted universal instructions), DEVELOPMENT_ROADMAP.md, the four Project knowledge files and the Phase 03.0 coordination note. This explicitly authorizes the local homepage prototype, local build and preview only; do not push, deploy, modify external records or regenerate paid artwork.

Use Theme 18 — Pack Ops / Tactical Operator. This is an editorial variation of House of Boxer, NOT the future independent Pack Ops member workspace. Inspect the actual owner-selected revised Theme 18 reference; the historical index points to design-concepts/in-good-paws-18-pack-ops.png, but do not substitute a conflicting-number composite or assume the standard filename contains the revision. Confirm the registered variation ID and route; proposed /house-of-boxer/pack-ops/ must not collide with the independent property. Inspect current main and assigned paths. Preserve all other editions and properties; shared integration belongs to the coordinator.

CREATIVE DIRECTION
An affectionate fictional canine command structure: operational dossiers, field manuals, unit typography, mission-board presentation and restrained tactical graphics. Proposed motto: 'Semper Slobber.' Ranks, missions and decorations are comic inventions, never actual service or family-history claims. Use the selected reference for hierarchy, color and visual composition; do not turn it into a generic enterprise dashboard.

FIRST BATCH — HOMEPAGE
Build a real source-rendered responsive command homepage, distinctive masthead, reference-driven hero, five-dog personnel roster, fictional mission board, selected original stories or archive highlights, visual media entry points and a respectful honor/remembrance section. Keep documentary information separate from fictional operational labels. Use existing approved portraits and art. Present only working routes as available; label deferred pages and features. Avoid new login, actual operational infrastructure or a parallel application framework.

FOLLOW-ON PLAN (not authorized for execution by this prompt)
- Personnel files: five individual portfolios with genuine records and separately labeled fictional call signs or ranks.
- Mission logs / after-action reports: clearly fictional domestic canine missions, not actual service or incidents.
- Field archive: original articles, photos, videos and supported timelines in purpose-specific layouts.
- Unit commendations and honor roll: real remembrance presented with dignity; do not invent awards as real facts.
- Signature experience: humorous mission briefing or printable personnel card using local eligible content.
- Edition selector and cross-edition integration through the coordinator.

ACCEPTANCE
Deliver a coherent tactical editorial homepage with recognizable dogs, canonical order, readable labels, responsive layout and no confusion with the future standalone Pack Ops property. Validate source/build/routes and inspect rendered output when possible. If the revised reference cannot be accessed, explicitly report the limitation and avoid claiming fidelity; use a provisional local structure only where useful. Report actual preview or run instructions, files, tests and integration blockers. Stop after homepage delivery and propose the next page batch.
```

---

## 04_IN_GOOD_PAWS_PORTAL — Phase 04

**Open after the Phase 03 route inventory and integration are available. Attach Theme 04 and the latest integration handoff.**

```text
Proceed with Phase 04.0–04.1: the first local-only source-code development batch for the central In Good Paws portal. Follow 00_MASTER_DEVELOPMENT in DEVELOPMENT_PROMPTS.md (or the pasted universal instructions), DEVELOPMENT_ROADMAP.md, the four Project knowledge files and the current Phase 03 integration handoff. This explicitly authorizes local portal inspection, homepage source implementation, local build and preview only; do not push, deploy, modify external records, regenerate paid assets, or implement later batches automatically.

Inspect current main of JFeimster/in-good-paws, AGENTS.md, existing portal scaffold and root route, current registries and Phase 03 edition routes. Verify status and ownership before modifying any shared files. Preserve all existing property-prefixed routes, Canine Riot and its four editions, Memento Canis, and The Goodest Company. Do not reset or replace the existing site ecosystem. If the portal cannot be integrated without a shared change outside the assigned boundary, produce isolated source and report the minimal dependency.

Use the In Good Paws property ID and Theme 04 — Pack Collective. Inspect the actual attached or registered design-concepts/in-good-paws-04-pack-collective.png. Follow the original visual composition rather than generic SaaS styling. The intended role is umbrella gateway; verify its current registered route and root handling instead of assuming a new path or overwriting existing redirects.

CREATIVE DIRECTION
'A life shared with good dogs.' An editorial portal for stories, companionship, creative mischief and discovery. Each property should retain its own voice. The portal makes the distinct worlds easy to discover rather than imposing one global visual system.

FIRST BATCH — HOMEPAGE
Build a working responsive homepage using source files and actual eligible family photographs/art. Include umbrella branding and navigation, a reference-led hero, discovery of available properties and House of Boxer editions, the five original pack members in canonical order, selected stories/media, remembrance and community gateways, and a compact purpose statement. Derive destination cards from existing registries and content wherever practical. Distinguish available routes from planned destinations; don't advertise unimplemented features as live. All available links must resolve. Preserve privacy and label creative imagery. Use real HTML/CSS, not a flattened mockup. Do not copy full articles into a new duplicate database.

FOLLOW-ON BATCHES (not authorized for execution by this prompt)
04.2 Explore: property and edition discovery driven by existing registries.
04.3 The Pack, Stories, Gallery, Remembrance: unified public discovery with links to canonical content and property-specific portfolios.
04.4 Experiences, Community and About: discover implemented experiences, gateway to The Goodest Company, project purpose.
04.5 Search: static build-time index and lightweight client-side filtering over eligible public content only. No backend required.
04.6 Cross-property navigation, route consistency, metadata and canonical URLs; avoid duplicate indexing of identical article content without a deliberate canonical policy.
04.7 Full responsive and ecosystem regression validation.

ACCEPTANCE
The first homepage must be a visually coherent portal that links real available destinations and clearly distinguishes planned work. Use current registry status rather than historical counts. Preserve existing direct URLs and unrelated source. Run relevant build/validation and inspect rendered desktop/mobile views if available. Report actual local preview URL only if verified, or run instructions; identify any untested routes and shared dependencies. Stop after 04.0–04.1, with a concise delivery report and next proposed batch.
```

---

## 99_DEVELOPMENT_HANDOFF — Reusable continuity prompt

**Use before a long thread ends or after a meaningful batch. Read-only report by default.**

```text
Generate a concise, source-grounded development handoff for the current In Good Paws batch so another conversation can continue without reconstructing the project. Read the current relevant source and available execution results when needed. Follow DEVELOPMENT_ROADMAP.md and 00_MASTER_DEVELOPMENT. This is a read-only handoff request: do not edit source or documentation in GitHub, push, deploy, or trigger paid actions. If asked to create a local downloadable handoff file, do so only within that stated scope.

Return a standalone Markdown handoff containing:

1. Phase, batch, property/variation and exact current objective.
2. Repository, starting SHA, latest verified remote SHA, resulting commit SHA only if actually committed, and current local dirty/uncommitted state if known. Distinguish historical baseline from current source; never instruct a reset to an older commit by default.
3. What actually shipped or was edited, changed paths, implemented routes and current publication/implementation status when verified. Separate local output from remote state.
4. Owner decisions, visual reference paths, approved asset selections, protected paths, and scope exclusions. Include unresolved reference or asset gaps.
5. Actual validation commands and outcomes, browser screenshots/viewport checks only if performed, preview URL only if verified, or precise local run instructions. State what was not tested.
6. Shared-file ownership, parallel-thread dependencies and any pending integration patches. Preserve Goodest Company and other property work; list conflicts explicitly.
7. Remaining blockers versus optional refinements, and the single highest-leverage next development batch with its acceptance criteria.
8. A copy-ready continuation prompt for a successor conversation. Instruct it to read the four existing knowledge files, DEVELOPMENT_ROADMAP.md, DEVELOPMENT_PROMPTS.md, AGENTS.md and current main, preserve existing architecture and content, and begin with read-only inspection. Do not authorize additional remote or paid actions. Include exact scope for the next proposed local batch, to be executed only if the owner explicitly directs it.

Do not repeat the complete project history, invent tests or commit IDs, or reopen discarded revisions. Preserve current evidence and decisions. If you cannot inspect current state, label the handoff accordingly. Suggest replacing the relevant handoff snapshot only after owner authorization; do not create a second source of truth.
```

---

## Coordination and limitations

The launch prompts intentionally stop after a small local homepage batch so the owner can see actual visual progress before expanding the scope. The user can authorize a larger local batch explicitly when desired; no routine remote approval ritual is introduced beyond the owner's existing execution-safety boundary.

The named theme assignments and architecture come from the December 7 Project knowledge files; the revised Phase 03/04 sequence comes from the owner. The specific editorial slogans, signature features, page breakdowns and proposed route examples are suggestions. The current repository, actual image files, assigned paths and latest shared-script ownership have not been verified in preparing this library. Phase 03.0 is designed to resolve those narrowly scoped uncertainties. No GitHub or other external resource was modified to create these prompts.
