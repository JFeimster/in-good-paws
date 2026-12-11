# In Good Paws — YouTube video research

Research date: December 6, 2026. Research staging only; no canonical integration, publication or deployment.

## Retrieval and verification

All four public watch pages, oEmbed responses and yt-dlp metadata extractions succeeded. All report public availability and embedding permission. Playback and full audiovisual content were not tested or downloaded. Original titles, full descriptions, tags, publication timestamps, durations, channel identities and thumbnail URLs are preserved in the JSON. An empty original description is represented as null with `descriptionStatus: verified-empty`.

The web reader could not open YouTube or the two articles, and exact-ID web search returned no results. Direct public HTTP retrieval succeeded. No Data API key was found among suitably named process environment variables; no Data API call was made. No access controls were bypassed. Installed yt-dlp 2026.07.04 warned about its age; no update or configuration changes were made.

Watch-page player JSON, oEmbed and yt-dlp agree on the titles. Stream dimensions, not iframe or thumbnail dimensions, determine orientation. Public embedding permission is a metadata result, not a completed website playback test.

| Video | Publication timestamp (source offset) | Duration | Encoded aspect ratio | Subject |
|---|---|---|---|---|
| [Remembering Brutus](https://www.youtube.com/watch?v=FP3eRxct4Hw) | 2020-10-12T21:24:07-07:00 | 60 sec | 1:1 (square) | dog-brutus |
| [A Dog Walking in a World Gone Mad](https://www.youtube.com/watch?v=LvqtQvYUV_w) | 2022-11-23T01:16:03-08:00 | 30 sec | 9:16 (portrait) | Unknown dog |
| [Cookie, Forever in Our Hearts](https://www.youtube.com/watch?v=z75IeZ5Hz4Y) | 2015-01-12T15:26:31-08:00 | 104 sec | 4:3 (landscape) | dog-cookie |
| [Remembering Coco](https://www.youtube.com/watch?v=dCV2xG6L5Ak) | 2021-12-05T11:55:22-08:00 | 346 sec | 1:1 (square) | dog-coco |

## Important integration findings

- FP3eRxct4Hw and dCV2xG6L5Ak are square 1:1 streams. Their iframe dimensions differ. Existing orientation fields should be reviewed by the primary development session.
- Brutus is supported by the first article’s explicit subject and direct video embed; no visual identity guess is needed.
- Cookie’s description supplies a September 2009 rescue and January 4, 2015 death. These are owner-reported events, not video recording dates.
- Coco’s description mentions Ginger, Brutus and Cookie; mention does not prove appearance and should not create portfolio media associations.
- Canonical lifeStatus values for Brutus, Coco and Cookie are currently null; remembrance evidence is flagged for reconciliation, without editing those records.
- Automatic caption tracks are advertised for the walking Short (English) and Coco (Spanish). Both JSON3 and VTT requests returned empty responses. No transcript was recovered; ASR language is not a verified narration language.
- No caption tracks were advertised for the Brutus or Cookie videos. This does not prove there is no on-screen text.
- Playlist membership remains unknown, not “none.”
- All placements below are proposals. Existing registry property/experience/variation distinctions and planned statuses remain intact.

## I Lost A Friend Today: Tribute To A Dog

Video ID: `FP3eRxct4Hw` · [Original source](https://youtube.com/shorts/FP3eRxct4Hw) · [Watch](https://www.youtube.com/watch?v=FP3eRxct4Hw) · [Embed](https://www.youtube.com/embed/FP3eRxct4Hw)

Channel: [Jason Feimster](https://www.youtube.com/channel/UCOdWQ2MfEvMCMeJb56zkFfw). Publication: 2020-10-12T21:24:07-07:00. Duration: 60 seconds. Format: YouTube Short; 1:1 square.

### Supported source findings

The article names Brutus, describes a video of photos of Brutus over the years, and directly embeds FP3eRxct4Hw. Identity is supported by the associated article, not by the video title alone.

The article recalls Brutus as a companion to the author and his wife. Article describes a compilation of photographs taken over the years.

Related article: [story-01](https://fthustler.wordpress.com/2020/10/12/tribute-to-a-dog/). The exact video ID occurs in the article embed.

- Brutus remembrance article publication: 2020-10-12 (source-verified-publication).
- Brutus death: 2020-10-12 (candidate-inferred-from-article-dateline-and-today-wording; review before canonical life-event integration).

### Generated editorial recommendations

- Display title: Remembering Brutus
- Description: A one-minute tribute associated with Jason Feimster’s article remembering Brutus.
- Caption: Remembering Brutus and a life shared together.
- Keywords: Brutus, dog tribute, pet loss, friendship
- Categories: remembrance, personal history, tribute
- Existing collection candidates: collection-life-in-pictures, collection-the-forever-pack

| Destination | Recommendation | Reason |
|---|---|---|
| In Good Paws | secondary | Curated gateway card linking to the appropriate personal archive or remembrance context. |
| The House of Boxer | secondary | Personal family video archive; retain the original tone. |
| Memento Canis | primary | Remembrance and personal history are the supported central themes. |
| Noble Beasts | secondary | Use an understated family portrait/history presentation; no invented biography. |
| The Dogfather Files | conditional | Family archive cross-reference only; avoid comic criminal framing of a tribute. |
| The Urban Pack | not-recommended | No supported urban activity or location theme. |
| Pack Ops | internal-reference-only | Potential future asset-review record, not public editorial placement; workspace is planned. |
| The Leash Library | conditional | Personal reflection or archive reading companion; not a training or care instruction source. |
| The Good Dog Gazette | conditional | Possible archival remembrance feature; preserve original dates and avoid presenting it as current news. |
| The Hall of Nonsense | not-recommended | Remembrance should remain separate from humor. |
| The Forever Pack | primary | Explicit remembrance context; preserve subject and source attribution. |
| Individual dog portfolios | primary | Attach to dog-brutus as a tribute; do not attach dogs merely mentioned in the description. |

### Unresolved information

- Recording dates and individual photo dates are unknown.
- Actual visual subjects and scene-by-scene activity were not reviewed.
- Complete playlist membership is unknown.
- No transcript text retrieved.
- YouTube timestamp is October 12 in its -07:00 offset, October 13 in UTC and America/New_York; preserve the timestamp rather than treating yt-dlp UTC upload date as a contradiction.

### Source references

- [watch](https://www.youtube.com/watch?v=FP3eRxct4Hw): HTTP GET + ytInitialPlayerResponse parsing; retrieved.
- [oembed](https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=FP3eRxct4Hw&format=json): HTTP GET JSON; retrieved.
- [yt-dlp](https://www.youtube.com/watch?v=FP3eRxct4Hw): metadata-only extraction; retrieved.
- [article](https://fthustler.wordpress.com/2020/10/12/tribute-to-a-dog/): Public HTTP GET; article text and embedded video ID inspected; retrieved.

## 🐶 A Dog Walking in a World Gone Mad 🌎

Video ID: `LvqtQvYUV_w` · [Original source](https://youtube.com/shorts/LvqtQvYUV_w) · [Watch](https://www.youtube.com/watch?v=LvqtQvYUV_w) · [Embed](https://www.youtube.com/embed/LvqtQvYUV_w)

Channel: [Jason Feimster](https://www.youtube.com/channel/UCOdWQ2MfEvMCMeJb56zkFfw). Publication: 2022-11-23T01:16:03-08:00. Duration: 30 seconds. Format: YouTube Short; 9:16 portrait.

### Supported source findings

Title and tags support dog walking. Retrieved metadata does not name the dog; the owner confirms the dog is Hercules.

No further personal memory was established from retrieved source text.

Title and tags support dog walking; tags mention a fawn boxer, Kingstowne/Alexandria, Virginia, and Alan Watts. Those tags are source metadata, not independent proof of filming location, dog identity, narration, or a person appearing.

### Generated editorial recommendations

- Display title: A Dog Walking in a World Gone Mad
- Description: A short dog-walking video with a reflective title; the owner confirms the dog is Hercules.
- Caption: A dog walk in a world gone mad.
- Keywords: dog walking, boxer, everyday life, reflection
- Categories: daily life, dog walking, reflection
- Existing collection candidates: collection-life-in-pictures

| Destination | Recommendation | Reason |
|---|---|---|
| In Good Paws | secondary | Curated gateway card linking to the appropriate personal archive or remembrance context. |
| The House of Boxer | primary | Personal family video archive; retain the original tone. |
| Memento Canis | secondary | Reflection collection, conditional on reviewing the actual audio. |
| Noble Beasts | secondary | Use an understated family portrait/history presentation; no invented biography. |
| The Dogfather Files | conditional | Possible everyday family dossier entry with the owner-confirmed Hercules association. |
| The Urban Pack | primary | Walking theme fits; Kingstowne location is only a tag-based candidate. |
| Pack Ops | internal-reference-only | Potential future asset-review record, not public editorial placement; workspace is planned. |
| The Leash Library | conditional | Personal reflection or archive reading companion; not a training or care instruction source. |
| The Good Dog Gazette | conditional | Possible everyday-life column after content review; not location reporting. |
| The Hall of Nonsense | not-recommended | Title alone does not establish humorous video content. |
| The Forever Pack | not-recommended | No evidence this is remembrance content. |
| Individual dog portfolios | primary | Owner confirmed Hercules is the featured dog. |

### Unresolved information

- Recording dates and individual photo dates are unknown.
- Actual visual subjects and scene-by-scene activity were not reviewed.
- Complete playlist membership is unknown.
- No transcript text retrieved.
- Dog identity: Hercules, explicitly confirmed by the owner.
- Description is verified empty.
- Duration differs: videoDetails and yt-dlp say 30 seconds; microformat says 31.
- Alan Watts appears in tags only; narration attribution and exact words are unverified.
- Filming location is not verified.

### Source references

- [watch](https://www.youtube.com/watch?v=LvqtQvYUV_w): HTTP GET + ytInitialPlayerResponse parsing; retrieved.
- [oembed](https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=LvqtQvYUV_w&format=json): HTTP GET JSON; retrieved.
- [yt-dlp](https://www.youtube.com/watch?v=LvqtQvYUV_w): metadata-only extraction; retrieved.

## Cookie "The Princess" - Forever in Our Hearts

Video ID: `z75IeZ5Hz4Y` · [Original source](https://youtu.be/z75IeZ5Hz4Y) · [Watch](https://www.youtube.com/watch?v=z75IeZ5Hz4Y) · [Embed](https://www.youtube.com/embed/z75IeZ5Hz4Y)

Channel: [Jason Feimster](https://www.youtube.com/channel/UCOdWQ2MfEvMCMeJb56zkFfw). Publication: 2015-01-12T15:26:31-08:00. Duration: 104 seconds. Format: YouTube video; 4:3 landscape.

### Supported source findings

Original title explicitly names Cookie; description identifies her as a fawn boxer.

Owner describes photographs collected in an iPhoto album over the years.

- Cookie rescued from Animal Welfare League of Arlington, VA: 2009-09 (explicit-owner-description).
- Cookie died following a massive stroke: 2015-01-04 (explicit-owner-description; medical cause is owner-reported).

### Generated editorial recommendations

- Display title: Cookie, Forever in Our Hearts
- Description: A memorial slideshow remembering Cookie, identified in the original description as a rescued fawn boxer.
- Caption: Remembering Cookie, “The Princess.”
- Keywords: Cookie, The Princess, boxer, memorial, rescue history
- Categories: remembrance, personal history, slideshow
- Existing collection candidates: collection-life-in-pictures, collection-the-forever-pack

| Destination | Recommendation | Reason |
|---|---|---|
| In Good Paws | secondary | Curated gateway card linking to the appropriate personal archive or remembrance context. |
| The House of Boxer | secondary | Personal family video archive; retain the original tone. |
| Memento Canis | primary | Remembrance and personal history are the supported central themes. |
| Noble Beasts | secondary | Use an understated family portrait/history presentation; no invented biography. |
| The Dogfather Files | conditional | Family archive cross-reference only; avoid comic criminal framing of a tribute. |
| The Urban Pack | not-recommended | No supported urban activity or location theme. |
| Pack Ops | internal-reference-only | Potential future asset-review record, not public editorial placement; workspace is planned. |
| The Leash Library | conditional | Personal reflection or archive reading companion; not a training or care instruction source. |
| The Good Dog Gazette | conditional | Possible archival remembrance feature; preserve original dates and avoid presenting it as current news. |
| The Hall of Nonsense | not-recommended | Remembrance should remain separate from humor. |
| The Forever Pack | primary | Explicit remembrance context; preserve subject and source attribution. |
| Individual dog portfolios | primary | Attach to dog-cookie as a tribute; do not attach dogs merely mentioned in the description. |

### Unresolved information

- Recording dates and individual photo dates are unknown.
- Actual visual subjects and scene-by-scene activity were not reviewed.
- Complete playlist membership is unknown.
- No transcript text retrieved.

### Source references

- [watch](https://www.youtube.com/watch?v=z75IeZ5Hz4Y): HTTP GET + ytInitialPlayerResponse parsing; retrieved.
- [oembed](https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=z75IeZ5Hz4Y&format=json): HTTP GET JSON; retrieved.
- [yt-dlp](https://www.youtube.com/watch?v=z75IeZ5Hz4Y): metadata-only extraction; retrieved.

## The Loss of Another Four-Legged Friend’s Love

Video ID: `dCV2xG6L5Ak` · [Original source](https://youtu.be/dCV2xG6L5Ak) · [Watch](https://www.youtube.com/watch?v=dCV2xG6L5Ak) · [Embed](https://www.youtube.com/embed/dCV2xG6L5Ak)

Channel: [Jason Feimster](https://www.youtube.com/channel/UCOdWQ2MfEvMCMeJb56zkFfw). Publication: 2021-12-05T11:55:22-08:00. Duration: 346 seconds. Format: YouTube video; 1:1 square.

### Supported source findings

Description addresses late #CocoTheBoxer. The matching article directly embeds dCV2xG6L5Ak.

Description remembers Coco’s friendship and sweetness. Ginger, Brutus and Cookie are mentioned in the text; this does not establish their visual appearance.

Related article: [story-03](https://fthustler.wordpress.com/2021/11/18/the-loss-of-another-dogs-love/). The exact video ID occurs in the article embed.

- Coco remembrance article publication: 2021-11-18 (source-verified-publication).

### Generated editorial recommendations

- Display title: Remembering Coco
- Description: A personal tribute to Coco, with reflections on friendship, loss, and the wider canine family.
- Caption: For Coco, with love and gratitude.
- Keywords: Coco, CocoTheBoxer, friendship, pet loss, remembrance
- Categories: remembrance, personal essay, tribute
- Existing collection candidates: collection-life-in-pictures, collection-the-forever-pack

| Destination | Recommendation | Reason |
|---|---|---|
| In Good Paws | secondary | Curated gateway card linking to the appropriate personal archive or remembrance context. |
| The House of Boxer | secondary | Personal family video archive; retain the original tone. |
| Memento Canis | primary | Remembrance and personal history are the supported central themes. |
| Noble Beasts | secondary | Use an understated family portrait/history presentation; no invented biography. |
| The Dogfather Files | conditional | Family archive cross-reference only; avoid comic criminal framing of a tribute. |
| The Urban Pack | not-recommended | No supported urban activity or location theme. |
| Pack Ops | internal-reference-only | Potential future asset-review record, not public editorial placement; workspace is planned. |
| The Leash Library | conditional | Personal reflection or archive reading companion; not a training or care instruction source. |
| The Good Dog Gazette | conditional | Possible archival remembrance feature; preserve original dates and avoid presenting it as current news. |
| The Hall of Nonsense | not-recommended | Remembrance should remain separate from humor. |
| The Forever Pack | primary | Explicit remembrance context; preserve subject and source attribution. |
| Individual dog portfolios | primary | Attach to dog-coco as a tribute; do not attach dogs merely mentioned in the description. |

### Unresolved information

- Recording dates and individual photo dates are unknown.
- Actual visual subjects and scene-by-scene activity were not reviewed.
- Complete playlist membership is unknown.
- No transcript text retrieved.
- Spanish automatic caption track is advertised; do not infer spoken language from ASR metadata.
- Death date not specified; November 18 article date and December 5 upload date are not recording or death dates.

### Source references

- [watch](https://www.youtube.com/watch?v=dCV2xG6L5Ak): HTTP GET + ytInitialPlayerResponse parsing; retrieved.
- [oembed](https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=dCV2xG6L5Ak&format=json): HTTP GET JSON; retrieved.
- [yt-dlp](https://www.youtube.com/watch?v=dCV2xG6L5Ak): metadata-only extraction; retrieved.
- [article](https://fthustler.wordpress.com/2021/11/18/the-loss-of-another-dogs-love/): Public HTTP GET; article text and embedded video ID inspected; retrieved.

## Delivery boundary

Only the two requested files under `imports/videos/` were written. Canonical dog, media, story, collection and timeline records and the property registry were read for context. No application source, build script, configuration, external resource or canonical registry was modified. No new infrastructure was created.

The JSON separates original source metadata, verification evidence, supported content, generated editorial recommendations, unresolved fields and canonical integration notes. It retains existing media and dog IDs for review without creating duplicate canonical records.
