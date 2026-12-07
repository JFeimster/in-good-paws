# EXECUTE PHASE 02G — ORIGINAL ARTICLE IMPORT & CONTENT ENRICHMENT

## 1. Assignment

Import the owner's original WordPress articles into the In Good Paws Federation-Ready Hybrid (D+) ecosystem.

Use the original writings and associated media to substantially enrich the currently implemented properties:

- The House of Boxer — Canine Riot.
- Memento Canis — Cinematic Editorial.

The objective is to transition these properties from functional websites with limited content into authentic, interconnected personal archives, editorial publications and photographic portfolios.

Repository:

`C:\Users\jason\OneDrive\Desktop\Sites\In Good Paws`

Implement the complete content integration batch.

Do not merely produce an article inventory or another implementation plan.

## 2. Existing development status

The following development batches have already been implemented:

- Phase 00 — Federation-Ready Hybrid Foundation.
- Phase 01 — Memento Canis.
- Phase 02 — House of Boxer.
- Phase 02B — Canine Riot Visual Optimization.
- Phase 02C — Authentic Photography Integration.
- Phase 02D — Video Integration and Media Corrections.
- Phase 02E — Canonical Video Metadata Integration.

Phase 02F — Comprehensive UI Refinement is the immediately preceding development batch.

Preserve the visual and functional improvements delivered through Phase 02F.

Do not overwrite concurrent development changes.

If Phase 02F is still modifying application files or shared registries, perform read-only source extraction first and defer overlapping file modifications until that session finishes.

## 3. Source article files

The owner has supplied four complete Chrome webpage exports.

Source directory:

`imports/articles/`

Confirmed files:

- `dogs-are-mans-best-wingman.html`
- `i-lost-a-friend-today.html`
- `i-lost-another-friend-today.html`
- `the-loss-of-another-dogs-love.html`

Accompanying resource directories:

- `dogs-are-mans-best-wingman_files/`
- `i-lost-a-friend-today_files/`
- `i-lost-another-friend-today_files/`
- `the-loss-of-another-dogs-love_files/`

Inspect the actual saved HTML files and associated resources.

Use these local source files as the primary basis for extraction.

Do not repeat unsuccessful remote article retrieval attempts when complete local copies are available.

## 4. Original publication references

### Article 01

Title: I Lost A Friend Today: Tribute To A Dog

Published: October 12, 2020

Original URL:

https://fthustler.wordpress.com/2020/10/12/tribute-to-a-dog/

Primary association: Brutus.

### Article 02

Title: I Lost Another Friend Today

Published: September 28, 2021

Original URL:

https://fthustler.wordpress.com/2021/09/28/i-lost-another-friend-today/

Determine relevant dog associations from the complete original article.

### Article 03

Title: The Loss of Another Four-Legged Friend's Love

Published: November 18, 2021

Original URL:

https://fthustler.wordpress.com/2021/11/18/the-loss-of-another-dogs-love/

Primary association: Coco.

Also identify explicitly supported references to Ginger, Brutus, Cookie and other members of the family.

### Article 04

Title: Dogs Are Man's Best Wingman

Published: December 18, 2019

Original URL:

https://fthustler.wordpress.com/2019/12/18/dogs-are-mans-best-wingman/

Primary subject: Dogs, companionship, friendship and the human experience.

Determine specific dog associations from the article itself.

Verify titles, authorship, dates and other factual metadata against the saved source files.

Preserve original publication information.

## 5. Extract original article content

Extract the complete original article bodies.

Preserve:

- Original titles.
- Authorship.
- Original publication dates.
- Paragraph structure.
- Headings.
- Subheadings.
- Emphasis.
- Quotations.
- Poetry.
- Hyperlinks.
- Image placement.
- Image captions.
- Video references.
- Relevant embedded content.
- Original author voice.

Remove unrelated WordPress page elements, including:

- Global website navigation.
- Sidebars.
- Advertising.
- Cookie notices.
- Subscription widgets.
- Tracking scripts.
- Unrelated recommendations.
- Social sharing widgets.
- Comments unless explicitly requested.
- WordPress theme-specific presentation markup.

Treat the imported HTML as untrusted source content.

Do not execute embedded scripts or copy arbitrary webpage code into the application.

Sanitize imported content and preserve only necessary editorial markup.

Do not rewrite, summarize or modernize the original articles in place of importing their complete text.

Generated summaries and excerpts may be stored separately for editorial discovery.

## 6. Canonical article storage

Inspect the existing content architecture before introducing new conventions.

If no equivalent article body storage exists, use:

`shared/content/articles/`

Normalize each original article into an individual Markdown file:

- `i-lost-a-friend-today.md`
- `i-lost-another-friend-today.md`
- `the-loss-of-another-dogs-love.md`
- `dogs-are-mans-best-wingman.md`

Maintain the existing `shared/data/stories.json` registry as the canonical story index.

Reuse existing story IDs and slugs.

Update existing story records to reference their imported content bodies.

Do not create duplicate story records.

Keep factual metadata canonical rather than maintaining conflicting editable copies in multiple locations.

Preserve the original HTML exports and accompanying resource directories within the raw imports directory.

Do not expose raw import files through the public build.

## 7. Article media extraction

Inspect all four accompanying webpage resource directories.

Identify editorially relevant:

- Authentic dog photographs.
- Family photographs.
- Original article featured images.
- Tribute artwork.
- Historical photographs.
- Embedded video thumbnails.
- Original illustrations.
- Other relevant media.

Do not indiscriminately import every downloaded webpage resource.

Exclude unrelated:

- WordPress logos.
- Advertisements.
- Tracking pixels.
- Author avatars that are not needed.
- Social media icons.
- Theme graphics.
- JavaScript files.
- Stylesheets.
- Duplicate thumbnails.
- Unrelated recommended article imagery.

Compare relevant photographs against existing canonical media assets.

Use file hashes and decoded pixel comparisons where appropriate to identify duplicates.

Reuse existing originals and optimized derivatives where available.

Preserve original source assets.

Generate optimized WebP derivatives when useful.

Assign stable media IDs and associate each image with the relevant article, dog profile and editorial collection.

Do not invent image capture dates, locations or dog identities.

Do not identify a dog solely from an unsupported visual assumption.

Owner-supplied photographs and article media intended for website inclusion are approved by default.

Respect explicitly private assets and distinguish owner-created material from unrelated third-party imagery.

Do not introduce another media approval workflow or separate local-preview build.

## 8. Dog profile enrichment

Review the complete original writings for explicitly documented information about:

- Hercules.
- Ginger.
- Coco.
- Brutus.
- Cookie.

Enrich existing canonical dog profiles using source-supported information.

Potential fields include:

- Biography.
- Breed.
- Nicknames.
- Personality traits.
- Habits.
- Favorite activities.
- Family relationships.
- Adoption history.
- Documented life events.
- Personal memories.
- Life status.
- Legacy.
- Associated articles.
- Associated photographs.
- Associated videos.

Distinguish between:

1. Explicit factual information.
2. Owner-described personality characteristics.
3. Direct personal memories.
4. Editorial interpretations.
5. Uncertain or unsupported information.

Do not turn philosophical reflections or humorous language into unsupported factual claims.

Where appropriate, create concise third-person biographies derived from the owner's original writings.

Preserve original first-person passages as attributed quotations or personal reflections.

Do not overwrite owner-confirmed information with weaker inferences.

Maintain references to the supporting article or source.

## 9. Canonical dog display order

Preserve the established default order throughout the ecosystem:

1. Hercules.
2. Ginger.
3. Coco.
4. Brutus.
5. Cookie.

Retain existing canonical dog IDs, slugs and profile URLs.

Preserve Cookie's documented nickname:

**The Princess.**

Do not create new dog records for alternate nicknames or editorial titles.

## 10. Timeline enrichment

Extract documented events and milestones from the original articles.

Potential timeline events include:

- Births, where explicitly documented.
- Joining the family.
- Important friendships.
- Family experiences.
- Adventures.
- Significant life events.
- Passing dates, where explicitly documented.
- Published tributes.
- Original article publication.
- Tribute video publication.

Use the existing canonical timeline registry.

Associate timeline entries with their supporting source.

Maintain appropriate date precision.

Distinguish:

- Event date.
- Photograph capture date.
- Social media publication date.
- Article publication date.
- Video publication date.
- Retrospective recollection.

Do not treat an article publication date as a dog's date of death unless the article explicitly establishes that relationship.

Do not invent exact dates when only approximate information is available.

Avoid duplicate timeline entries.

## 11. Existing video associations

Preserve the four enriched canonical video records established through Phase 02E.

### Brutus

I Lost A Friend Today: Tribute To A Dog

YouTube ID: `FP3eRxct4Hw`

Aspect ratio: 1:1.

Associate with Brutus's profile, remembrance page and matching original article.

### Hercules

A Dog Walking in a World Gone Mad

YouTube ID: `LvqtQvYUV_w`

Aspect ratio: 9:16.

Owner-confirmed identity and activity: Hercules on a dog walk.

Preserve the existing association.

### Cookie

Cookie “The Princess” — Forever in Our Hearts

YouTube ID: `z75IeZ5Hz4Y`

Aspect ratio: 4:3.

Associate with Cookie's profile and remembrance page.

### Coco

The Loss of Another Four-Legged Friend's Love

YouTube ID: `dCV2xG6L5Ak`

Aspect ratio: 1:1.

Associate with Coco's profile, remembrance page and matching original article.

Do not duplicate video records when their embeds appear in imported HTML.

Convert supported embedded video references into relationships with existing canonical media records.

Retain original video playback controls, responsive aspect ratios and click-to-load embeds.

## 12. Editorial enrichment

Generate useful editorial discovery metadata for each imported article.

Include where appropriate:

- Concise excerpt.
- Short editorial description.
- Relevant tags.
- Associated dogs.
- Primary subject.
- Editorial categories.
- Collection memberships.
- Related stories.
- Related media.
- Suggested featured image.
- Reading time derived from the actual article body.

Preserve original article titles and content.

Use existing collection records rather than creating redundant collections.

Evaluate relationships with:

- The Dogs That Made Me.
- The Four-Legged Philosophers.
- Man's Best Wingman.
- Of Dogs and Mortals.
- Letters to Good Dogs.
- Life in Pictures.
- The Forever Pack.
- The Chronicles.
- Family Legacy.
- Life With Boxers.

Only assign articles to collections where the content is genuinely relevant.

Avoid indiscriminately assigning every article to every collection.

## 13. Original quotations and reflections

Identify meaningful original passages from the owner's writings.

Potential themes include:

- Friendship.
- Loyalty.
- Unconditional love.
- Mortality.
- Impermanence.
- Gratitude.
- Companionship.
- Grief.
- Memento Mori.
- Lessons learned from dogs.

Preserve exact wording when presenting direct quotations.

Distinguish the owner's original words from quotations attributed to other authors.

Preserve poetry and its original attribution.

Do not manufacture quotations or attribute generated wording to the owner.

Use selected passages as editorial elements throughout relevant dog portfolios, remembrance pages and literary collections.

Reuse the existing content architecture.

Do not create a separate quotation database unless an existing canonical structure cannot reasonably support this requirement.

## 14. Ginger's remembrance content

Preserve Ginger's existing remembrance page, authentic photographs and documented March 25, 2017 family-post timeline.

Inspect the original articles for relevant passages about Ginger.

Particularly examine references to Ginger's relationship with Coco and the family in The Loss of Another Four-Legged Friend's Love.

Use the original article wording to establish any supported relationships, memories or personal reflections.

Do not invent additional details.

If the owner's new farewell tribute to Ginger has been supplied within the local imports directory, import it as an original article and associate it with:

- Ginger's canonical dog profile.
- Ginger's remembrance page.
- The Forever Pack.
- The Dogs That Made Me.
- Of Dogs and Mortals.
- Family Legacy.
- Relevant photographs.

If that final tribute is not present locally, preserve the existing remembrance page and report the missing tribute text.

Do not fabricate a farewell article or reconstruct it from an unavailable conversation.

## 15. Memento Canis content presentation

Substantially enrich the existing Memento Canis property.

Populate its existing:

- Homepage featured stories.
- Individual dog portfolios.
- Stories archive.
- Individual article pages.
- Photography galleries.
- Video galleries.
- Life timelines.
- Editorial collections.
- Remembrance archive.
- Individual remembrance pages.
- Related content sections.

Maintain the cinematic editorial visual direction.

Individual article pages should feel like a premium digital journal rather than a generic blog.

Use:

- Atmospheric photography.
- Strong editorial typography.
- Readable article widths.
- Generous but intentional spacing.
- Pull quotations.
- Original photographs.
- Inline tribute films.
- Appropriate captions.
- Associated dog profile cards.
- Related article links.
- Original publication attribution.

Preserve original article content while adapting its presentation to the Memento Canis visual system.

Replace generic empty states where authentic content is now available.

## 16. House of Boxer content presentation

Enrich the existing Canine Riot property using the same canonical articles, photographs and dog profile information.

Populate:

- Homepage editorial features.
- The Pack.
- Individual dog portfolios.
- The Chronicles.
- Article pages.
- Photography and video galleries.
- Pack history.
- Family legacy.
- The Hall of Nonsense, where relevant.

Maintain the Neo-Brutalist Jester and Dada Riot visual identity.

Use authentic content to create stronger editorial compositions.

Potential treatments include:

- Magazine-style article heroes.
- Graphic pull quotations.
- Photographic collages.
- Distinctive story cards.
- Collectible character profiles.
- Illustrated editorial labels.
- Associated photo and video features.

Keep remembrance and serious personal writings visually respectful.

Do not force humorous styling onto sensitive memorial passages.

Preserve the portrait-framing and responsive-layout improvements established during Phase 02F.

## 17. Individual remembrance pages

Enrich the existing remembrance pages for:

- Ginger.
- Coco.
- Brutus.
- Cookie.

Use available original articles, photographs, quotations, tribute videos and documented milestones.

Each remembrance page should support:

- Authentic primary portrait.
- Personal introduction.
- Biography or life story.
- Original tribute articles.
- Relevant original excerpts.
- Photography gallery.
- Tribute films.
- Documented life timeline.
- Related family memories.
- Links to the individual portfolio.

Use the same canonical content across remembrance and portfolio pages.

Do not duplicate article bodies or factual dog information in separate memorial records.

Do not add unsupported birth or death dates.

Replace placeholder content where authentic material is available.

Do not classify Hercules as deceased.

## 18. Future property integration

Prepare the imported canonical content for reuse in subsequent properties and design variations:

- Noble Beasts.
- The Dogfather Files.
- The Urban Pack.
- Pack Ops.
- In Good Paws Portal.
- The Leash Library.
- The Good Dog Gazette.

Register appropriate content relationships using existing mechanisms.

Do not create the future applications during this phase.

Do not introduce unfinished routes or broken public navigation.

The subsequent Phase 03 development batch should automatically benefit from the enriched canonical content.

## 19. Reusable article import workflow

Inspect existing import scripts before implementing additional tooling.

Where useful, create or extend a lightweight reusable importer for locally saved articles.

The importer should support:

- Chrome complete webpage exports.
- HTML article extraction.
- Relevant metadata extraction.
- Associated local resource discovery.
- Media deduplication.
- Markdown normalization.
- Canonical story updates.
- Source attribution.
- Safe repeated execution.

Add an npm command such as `npm run import:articles` only if an equivalent command does not already exist.

Repeated imports must not overwrite manually enriched biographies, owner-confirmed information, verified associations or existing editorial decisions.

Do not build a complex CMS, additional database or speculative automated content platform.

The goal is to make future article additions easy.

## 20. Visual and responsive quality

Preserve the improvements delivered through Phase 02F.

Verify that imported long-form content does not introduce:

- Clipped text.
- Horizontal overflow.
- Oversized photographs.
- Cropped dog faces.
- Broken nested grids.
- Unreadably narrow video cards.
- Misaligned captions.
- Excessively long unbroken URLs.
- Invalid heading hierarchy.
- Inconsistent image scaling.
- Overlapping content.
- Broken mobile layouts.

Use responsive article templates and existing shared media components.

Preserve each property's distinctive visual identity.

Do not sacrifice visual quality simply to display more content.

## 21. Verification

Run:

`npm run check`

Verify:

- All four original article bodies are imported.
- Existing story records are enriched without duplication.
- Original titles and publication metadata are preserved.
- Relevant article media is correctly registered.
- Embedded video associations are preserved.
- Dog biographies reflect documented source information.
- Timeline entries have appropriate source references and date precision.
- Relevant editorial collections are populated.
- Individual remembrance pages display the associated content.
- Article links and internal navigation work.
- Images load successfully.
- Desktop and mobile article layouts work.
- Existing media viewers and video players remain functional.
- Raw imports remain excluded from public output.

Perform targeted browser checks rather than another comprehensive architecture audit.

Generate representative visual previews of:

- Memento Canis article page.
- House of Boxer article page.
- Enriched Brutus portfolio.
- Enriched Coco remembrance page.
- Enriched Ginger remembrance page.
- Updated editorial collections.
- Representative mobile article layout.

Save screenshots under:

`previews/phase-02g/`

Inspect the actual rendered screenshots.

Fix meaningful visual and functional defects.

## 22. Development restrictions

Preserve:

- Federation-Ready Hybrid architecture.
- Existing applications.
- Existing canonical IDs.
- Existing media records.
- Existing video metadata.
- Existing authentic photographs.
- Existing build system.
- Existing visual improvements.
- Existing privacy protections.

Maintain one standard build output.

Do not introduce:

- Duplicate registries.
- Duplicate article bodies.
- Duplicate photographs.
- Separate preview builds.
- New approval workflows.
- Authentication.
- Supabase.
- Billing.
- External infrastructure.
- Unnecessary frameworks.

Do not deploy externally.

Do not begin Phase 03 automatically.

## 23. Acceptance criteria

Phase 02G is complete when:

1. All four locally supplied original articles have been imported in full.
2. The author's original words and publication metadata are preserved.
3. Relevant associated media has been identified and integrated.
4. Canonical dog profiles are enriched using documented source information.
5. Supported life events are incorporated into existing timelines.
6. Relevant remembrance pages contain authentic original content.
7. Editorial collections are meaningfully populated.
8. Existing tribute videos are correctly associated.
9. Both implemented properties consume the enriched canonical content.
10. Visual quality and responsive behavior are preserved.
11. Repeated imports do not create duplicates or revert confirmed information.
12. Build and targeted browser verification pass.

Do not report unsupported or missing content as completed.

## 24. Execute

Proceed with the complete original article import and content enrichment batch.

Make reasonable routine implementation decisions independently.

Prioritize authentic content, meaningful editorial presentation and reusable canonical data.

Avoid unnecessary intermediate approval checkpoints and repeated audits.

At completion, provide one concise report covering:

- Articles successfully imported.
- Original article word counts.
- Photographs and other media discovered.
- New and reused media records.
- Dog profiles enriched.
- Documented timeline events extracted.
- Nicknames and personal characteristics discovered.
- Remembrance pages enriched.
- Editorial collections populated.
- Reusable importer functionality.
- Updated visual previews.
- Build and browser verification.
- Remaining content gaps or actual blockers.

Keep the standard local development server available on port 3897.

Conclude Phase 02G.

The next major development batch is Phase 03 — House of Boxer Alternative Design Variations.

Build an authentic family archive from the owner's original writings, photographs and memories. Do not substitute generic generated content for the genuine stories already available.