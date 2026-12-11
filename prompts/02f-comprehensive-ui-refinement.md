# EXECUTE PHASE 02F — COMPREHENSIVE UI & VISUAL REFINEMENT

## Assignment

Substantially improve the visual quality, composition, responsiveness and editorial presentation of the currently implemented In Good Paws properties.

Properties:

- The House of Boxer — Canine Riot
- Memento Canis — Cinematic Editorial

Repository:

`C:\Users\jason\OneDrive\Desktop\Sites\In Good Paws`

The existing websites are functionally implemented, but owner review has identified significant visual defects.

This is a frontend quality and art-direction development batch, not an architecture review.

Do not proceed to Phase 03 until this batch is complete.

## 1. Visual sources of truth

Use the established original design references:

- `in-good-paws-02-canine-riot.png`
- `in-good-paws-03-memento-canis.png`

Review the current rendered websites against their respective references.

The objective is to reproduce the visual character, composition and quality of the original designs as closely as reasonably possible, or improve upon them.

Matching colors and fonts alone is insufficient.

The UI must SLAP.

## 2. Critical portrait framing corrections

The current House of Boxer individual portfolio hero photographs are being cropped inappropriately.

Observed defects:

- Ginger's forehead and eyes are cut off.
- Hercules' face is substantially cut off.
- Brutus' eyes and upper head are cut off.
- Coco's forehead and ears are excessively cropped.
- Portrait-oriented photographs are being forced into wide landscape containers.

Correct these issues across every dog portfolio and affected media component.

Requirements:

- Preserve each dog's complete face, eyes, muzzle and distinguishing features.
- Use appropriate image aspect ratios.
- Prefer portrait-oriented photographic compositions when source photographs are vertical.
- Use `object-fit: contain` where preserving the complete photograph is more important than filling the container.
- Use `object-fit: cover` only where intentional cropping remains visually appropriate.
- Support per-image focal points using the existing media metadata structure where practical.
- Allow different crops for profile heroes, thumbnails and editorial cards without duplicating original assets.
- Use responsive containers rather than globally forcing photographs into one fixed height.
- Apply decorative frames, textures and graphic elements to integrate photographs with the selected theme.

Do not simply reposition every image using one global `object-position` value.

Verify all five individual portraits visually.

## 3. House of Boxer — Canine Riot

Strengthen the existing Neo-Brutalist Jester and Dada Riot art direction.

Preserve the bold typography, red, yellow, cream and black palette.

Improve:

- Asymmetric editorial layouts.
- Photographic cutout compositions.
- Distressed print textures.
- Halftone patterns.
- Torn-paper graphics.
- Handwritten annotations.
- Sticker-style labels.
- Collectible character cards.
- Visual variety between content sections.
- Graphic editorial discovery cards.
- Intentional typography hierarchy.
- Compact desktop composition.

Do not reduce Canine Riot to repetitive red panels with oversized black headings.

### Individual portfolios

Redesign individual profile heroes using a more intentional editorial composition.

The dog's photograph must be the visual focal point.

Use large expressive names, appropriate nickname treatments, graphic frames and genuine photographic content.

Where the canonical profile supports it, display:

- Name.
- Editorial title.
- Nicknames.
- Biography.
- Associated photographs.
- Videos.
- Stories.
- Timeline events.
- Legacy or remembrance links.

Use Cookie's documented nickname, “The Princess,” in an appropriate prominent presentation.

Do not display internal identifiers such as `dog-ginger` as prominent public-facing editorial copy.

Replace repetitive generic placeholder sections with available authentic content or discreet empty states.

Preserve all five canonical dog records and their display order.

## 4. Memento Canis — Collections redesign

The current collections page contains severely compressed video cards.

Symptoms include:

- Titles wrapping nearly one word per line.
- Metadata overflowing or being clipped.
- Excessively narrow thumbnails.
- Inconsistent card heights.
- Large unused horizontal areas.
- Video grids nested within containers that cannot accommodate them.

Rebuild the collection presentation.

Use full-width editorial sections with:

1. Collection title.
2. Concise introduction.
3. Associated articles, photographs or videos.
4. Responsive content grid.

Avoid reserving half the desktop content width solely for headings when the associated content requires additional space.

Use adaptive CSS grid layouts, container queries or equivalent responsive behavior.

Establish practical minimum card widths and allow grids to reduce their column count as available space decreases.

Avoid fixed three-column layouts inside narrow nested containers.

Ensure collection cards remain usable at every supported viewport width.

Collections containing actual content should not continue displaying generic “A collection in development” descriptions.

Provide concise, accurate editorial descriptions without inventing factual family information.

## 5. Shared video card corrections

Inspect the shared media components and every context in which video cards are rendered.

Video thumbnail presentation and video playback aspect ratio are separate concerns.

Implement consistent editorial thumbnail containers while preserving the verified native aspect ratio during playback.

Requirements:

- Consistent visual thumbnail framing within each card grid.
- Appropriate thumbnail sizing.
- Avoid unnecessary black bars and nested letterboxing in thumbnails.
- Do not crop essential subjects.
- Clearly visible playback controls.
- Legible duration badges.
- Readable titles.
- Metadata and links contained within the card.
- Responsive layouts.
- Appropriate vertical, square and 4:3 playback.
- Consistent card spacing and alignment.

Use separate compact and full-size card presentation modes only where they provide actual utility.

Do not allow a full-size video component to break when embedded within a smaller collection container.

Apply the corrections to:

- Video galleries.
- Editorial collections.
- Memorial archives.
- Individual memorial pages.
- Dog portfolios.
- Article pages.
- Related content sections.
- Future reusable media components.

Preserve functional YouTube embeds, original metadata, canonical associations and external playback links.

## 6. Memento Canis — Remembrance presentation

Improve the visual quality of the remembrance experiences.

Retain the cinematic editorial style:

- Warm charcoal.
- Ivory serif typography.
- Bronze borders.
- Atmospheric photography.
- Restrained editorial composition.

Make individual remembrance pages feel like intentional personal tributes rather than generic placeholder pages.

Use authentic portrait photography prominently.

Integrate available tribute films, stories, family photographs and documented milestones into coherent editorial sections.

Improve Ginger's gallery presentation while preserving the original family-post captions.

Do not invent dates or biographical information.

## 7. Authentic article content

Inspect `imports/articles/` for newly supplied HTML article exports and accompanying resource folders.

If source articles are available and the canonical import task is not running concurrently, process them using the existing instructions in:

`prompts/01a-canonical-content-import.md`

Preserve original article text, publication dates, authorship, associated media and source URLs.

Do not import WordPress navigation, comments, advertising, tracking scripts or unrelated sidebar content.

Extract article-associated photographs where useful and supported by the owner's supplied content.

Reuse existing canonical article and media IDs.

If another session is processing these articles, leave shared registries untouched until that task completes.

The visual refinement batch must not be blocked by incomplete article imports.

## 8. Responsive design requirements

Verify representative layouts at:

- 1600px
- 1440px
- 1024px
- 768px
- 390px

Pay particular attention to nested components.

Check for:

- Clipped text.
- Internal card overflow.
- Horizontal page overflow.
- Inappropriate image cropping.
- Excessive whitespace.
- Unreadably narrow content.
- Broken alignment.
- Inconsistent card heights.
- Overlapping elements.
- Incorrect image scaling.

A page-level horizontal overflow test is not sufficient.

Inspect the actual rendered components and their internal dimensions.

## 9. Visual verification

Capture updated browser screenshots of:

- Both property homepages.
- All five House of Boxer individual dog profile heroes.
- Representative Memento Canis dog portfolios.
- Memento Canis collections page.
- Both video galleries.
- Memento Canis remembrance archive.
- Individual remembrance pages.
- Representative desktop and mobile layouts.

Use the existing browser automation tools.

Save updated screenshots under:

`previews/phase-02f/`

Generate representative before-and-after comparisons.

Compare the homepages against the original design references.

Inspect the actual rendered screenshots rather than relying solely on successful route responses or automated build checks.

Correct the visual defects identified during this review.

## 10. Preserve existing infrastructure

Maintain:

- Federation-Ready Hybrid architecture.
- One canonical dog registry.
- One canonical media registry.
- One standard static build.
- Existing authentic photographs.
- Existing video metadata and dog associations.
- Existing article relationships.
- Existing responsive navigation.
- Existing public routes.
- Existing gallery and lightbox functionality.

Preserve canonical dog order:

Hercules, Ginger, Coco, Brutus, Cookie.

Do not create redundant registries, duplicate assets, additional approval workflows or separate preview builds.

Do not introduce authentication, billing, Supabase or external infrastructure.

Do not deploy externally.

## 11. Acceptance criteria

The batch is complete when:

- All five dogs' faces are properly framed.
- Memento Canis collection cards render at usable widths.
- Video metadata remains within card boundaries.
- Video titles are readable.
- Thumbnail and playback dimensions are handled appropriately.
- Both properties demonstrate materially improved art direction.
- Existing functionality remains intact.
- Desktop and mobile screenshots demonstrate the improvements.
- `npm run check` passes.

Do not claim completion based solely on successful automated tests.

## Execute

Implement the complete visual refinement batch.

Make meaningful frontend changes rather than producing another recommendations document.

Fix the observed defects and closely related presentation issues.

Generate the updated visual previews and provide a concise completion report.

Keep the standard local development server available on port 3897.

Do not proceed to Phase 03 automatically.