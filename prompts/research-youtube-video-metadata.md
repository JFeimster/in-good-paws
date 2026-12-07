# RESEARCH — IN GOOD PAWS VIDEO METADATA

## Assignment

Retrieve, verify and normalize metadata for the following owner-supplied YouTube videos for inclusion in the In Good Paws editorial ecosystem.

This is an independent research task that may run concurrently with Phase 02D development.

## Source videos

- https://youtube.com/shorts/FP3eRxct4Hw
- https://youtube.com/shorts/LvqtQvYUV_w
- https://youtu.be/z75IeZ5Hz4Y
- https://youtu.be/dCV2xG6L5Ak

## 1. Research methods

Use available tools and authorized public sources, including:

- YouTube public video pages.
- YouTube oEmbed.
- YouTube Data API, if an existing authorized API key is available.
- Browser automation.
- Publicly available transcripts and captions.
- yt-dlp metadata-only extraction, if available.
- Search engines and indexed video information.

Use multiple retrieval methods where necessary.

Do not download the underlying video files, bypass access controls or incur API charges.

## 2. Required metadata

Retrieve the following information for each video wherever available:

- Original title.
- YouTube video ID.
- Original source URL.
- Canonical watch URL.
- Embed URL.
- Original description.
- Channel name.
- Channel URL.
- Publication date.
- Duration.
- Video format.
- Orientation and aspect ratio.
- Thumbnail URLs.
- Tags and hashtags.
- Playlist associations.
- Transcript or captions, where available.
- Public availability.
- Embedding availability.

## 3. Editorial enrichment

Analyze the available video content, description, captions and supporting metadata.

Identify supported information concerning:

- Associated dogs.
- People appearing in the video, only when identified by supplied source information.
- Activities.
- Events.
- Locations.
- Relevant memories.
- Potential timeline associations.
- Original humor or captions.
- Relationships to existing articles.

Create suggested editorial metadata:

- Short display title.
- Concise description.
- Suggested caption.
- Search keywords.
- Content categories.
- Relevant editorial collections.
- Recommended website placements.

Clearly distinguish original source metadata from generated editorial recommendations.

Do not invent dog identities, dates, locations, activities or events.

Publication dates must not be treated as verified recording dates.

## 4. Property placement recommendations

Evaluate each video's suitability for:

- In Good Paws.
- The House of Boxer.
- Memento Canis.
- Noble Beasts.
- The Dogfather Files.
- The Urban Pack.
- Pack Ops.
- The Leash Library.
- The Good Dog Gazette.
- The Hall of Nonsense.
- The Forever Pack.
- Individual dog portfolios.

Recommend primary and secondary placements.

Preserve the editorial distinction between humorous, historical, personal and remembrance content.

## 5. Output files

Create the following research deliverables:

`imports/videos/youtube-video-metadata.json`

`imports/videos/youtube-video-research.md`

The JSON should contain normalized metadata, source references, verification status, recommended dog associations, suggested editorial metadata and proposed property placements.

The Markdown report should provide an easily readable summary of each video and identify unresolved information.

Use null values for unavailable factual metadata.

## 6. Concurrency restrictions

Phase 02D may be running simultaneously in another Codex session.

Do not modify:

- `shared/data/media.json`
- `shared/data/dogs.json`
- `shared/data/timelines.json`
- Application source files.
- Build scripts.
- Existing configuration files.
- Other development prompts.

Write research outputs only to `imports/videos/`.

The primary development session will handle canonical registry integration.

## Execute

Retrieve as much verified information as possible for all four videos.

Produce the structured research deliverables without unnecessary intermediate approval checkpoints.

Report successful retrievals, incomplete metadata and recommended editorial placements.

Do not publish, deploy or modify external resources.