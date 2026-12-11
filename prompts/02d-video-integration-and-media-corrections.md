# EXECUTE PHASE 02D — VIDEO INTEGRATION & MEDIA CORRECTIONS

## Assignment

Activate the video archives and correct remaining media presentation issues across the existing In Good Paws properties.

Preserve all completed development, canonical content and visual identities.

## 1. Register videos

Import the following owner-supplied YouTube URLs:

- https://youtube.com/shorts/FP3eRxct4Hw
- https://youtube.com/shorts/LvqtQvYUV_w
- https://youtu.be/z75IeZ5Hz4Y
- https://youtu.be/dCV2xG6L5Ak

Extract the canonical YouTube video IDs.

Register all four videos in the existing canonical media registry.

Where accessible, retrieve:

- Original video title.
- Description.
- Thumbnail.
- Publication date.
- Duration.
- Video orientation.
- Channel information.
- Associated dogs.
- Associated articles.
- Editorial collection relationships.
- Embedding availability.

Do not fabricate unavailable metadata or infer dog identities solely from thumbnails.

If metadata retrieval is unavailable, preserve the source URL and video ID, provide a functional playback link, and mark only the unavailable metadata as incomplete.

Owner-supplied videos intended for website inclusion are approved for inclusion by default.

Do not introduce additional approval workflows, separate preview builds or unnecessary visibility restrictions.

## 2. Video presentation

Implement responsive YouTube video cards and playback experiences.

Support both vertical Shorts and conventional landscape videos.

Use responsive aspect ratios appropriate to the source.

Prefer lightweight thumbnail-based video cards that load the YouTube player upon interaction.

Use privacy-enhanced YouTube embeds where supported.

Provide an external Watch on YouTube link when embedding is unavailable.

Do not autoplay videos.

Do not download or duplicate YouTube video files.

## 3. Canonical video placement

Use existing canonical media, story, dog and collection relationships to determine appropriate placement.

Integrate videos into:

- House of Boxer video gallery.
- Memento Canis video gallery.
- Associated individual dog portfolios.
- Relevant editorial articles.
- Family legacy collections.
- Memorial and remembrance pages where contextually appropriate.
- Photography and multimedia galleries where appropriate.

Prepare the canonical records for automatic reuse by future properties and design variations.

Do not duplicate media records.

## 4. Correct inaccurate media labels

The current Memento Canis gallery lightbox incorrectly displays the following label on an authentic owner-supplied Facebook screenshot:

"Illustrative concept portrait; not an authentic photograph."

Correct this behavior globally.

Derive image captions, source labels, alternative text and media classifications from the canonical media record.

Distinguish between:

- Authentic photographs.
- Historical family screenshots.
- Generated editorial illustrations.
- YouTube videos.
- Tribute films.

Do not label authentic owner-supplied photographs as illustrations.

Remove unnecessary verification-related wording from ordinary public-facing media presentation.

Preserve accurate attribution and labels for generated artwork.

## 5. Improve galleries and lightboxes

Review the existing photography gallery and lightbox implementations.

Improve:

- Image sizing.
- Responsive gallery compositions.
- Caption presentation.
- Image enlargement.
- Keyboard navigation.
- Previous and next controls.
- Touch interactions.
- Video playback.
- Original aspect-ratio preservation.

Make the entire media card clickable where appropriate.

Avoid awkward image overflow and unnecessarily small lightbox content.

Use consistent card framing without forcing all original photographs into destructive crops.

Preserve existing property-specific visual identities.

## 6. Ginger's remembrance gallery

Improve the presentation of Ginger's existing remembrance photographs.

Feature:

- Skulls & Roses portrait.
- March 25, 2017 puppy announcement.
- March 25, 2017 family homecoming post.
- Reading together photograph.
- A Bone to Pick photograph.

Organize these into a meaningful editorial sequence emphasizing the beginning of her life with the family, companionship, personality and remembrance.

Preserve the original Facebook captions.

Distinguish Facebook publication dates from verified photographic capture dates.

Do not invent additional dates or events.

Preserve the existing remembrance page and its relationship to Ginger's canonical profile.

## 7. Architecture

Maintain:

- One canonical media registry.
- One canonical dog registry.
- One standard static build.
- Existing public routes.
- Existing shared content architecture.
- Existing privacy protections for explicitly private assets.

Do not introduce Supabase, authentication, billing, separate media databases or additional preview build systems.

## 8. Verification

Run `npm run check`.

Verify:

- All four video records are registered.
- Video galleries are populated.
- Supported video embeds render correctly.
- External playback links work where embeds are unavailable.
- Authentic photographs are accurately labeled.
- Gallery lightboxes display the correct captions.
- Ginger's remembrance gallery renders correctly.
- Existing dog portraits remain intact.
- Desktop and mobile layouts remain functional.
- No duplicate media records are introduced.

Restart the standard local development server on port 3897 if necessary.

Generate representative screenshots of the updated video gallery and corrected remembrance lightbox.

Do not deploy externally.

## Execute

Complete this focused development batch immediately.

Do not repeat previous audits, redesign unrelated pages or request unnecessary approvals.

Report the four registered videos, verified metadata, editorial placements, remaining metadata gaps and build results.

Proceed directly with implementation.