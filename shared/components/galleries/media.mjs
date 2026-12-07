import {escapeHtml as e, safeHttpUrl} from '../../utilities/public-content.mjs';

export function mediaLabel(record) {
  if (record.kind === 'tribute-film') return 'Tribute film';
  if (record.provider === 'youtube') return 'YouTube video';
  if (record.kind === 'archival-social-post-screenshot') return 'Historical family screenshot';
  if (record.kind === 'owner-supplied-photograph') return 'Family photograph';
  if (record.kind === 'illustration' || /generated|concept|illustrat/i.test(record.provenance || '')) return 'Generated editorial illustration';
  return record.type === 'video' ? 'Video' : 'Photography';
}

export function mediaCaption(record) {
  return record.originalCaption || record.caption || record.editorialTitle || record.title || record.alt || mediaLabel(record);
}

export function mediaDate(record) {
  if (record.date) return `${record.date} · ${record.kind === 'archival-social-post-screenshot' ? 'Facebook post date' : 'Photo date'}`;
  if (record.publicationDate) return `${record.publicationDate.slice(0,10)} · YouTube publication`;
  return '';
}

export function mediaAttributes(record) {
  const values = {'media-id':record.id, 'image':record.path, 'alt':record.alt || record.title,
    'caption':mediaCaption(record), 'label':mediaLabel(record), 'date':mediaDate(record),
    'source':record.provider === 'youtube' ? record.channel?.name || 'YouTube' : record.kind === 'archival-social-post-screenshot' ? 'Family Facebook archive' : 'Family archive',
    'video-id':record.provider === 'youtube' ? record.videoId : null,
    'embed-allowed':record.embeddingAllowed === false ? 'false' : 'true',
    'ratio':record.aspectRatio || '16 / 9', 'watch-url':record.provider === 'youtube' ? safeHttpUrl(record.watchUrl) : null};
  return Object.entries(values).filter(([,value]) => value != null).map(([key,value]) => `data-${key}="${e(value)}"`).join(' ');
}

export function imageCard(record) {
  if (!record || record.type !== 'image') return '';
  const label = mediaLabel(record), caption = mediaCaption(record), date = mediaDate(record);
  return `<figure class="media-card media-photo ${record.kind === 'archival-social-post-screenshot' ? 'archive-screenshot' : ''}" data-filter-item data-category="${e((record.dogIds || []).join(' ') || 'editorial')}" data-text="${e([record.alt,caption,label].join(' ').toLowerCase())}"><button type="button" class="media-open lightbox-trigger" ${mediaAttributes(record)} aria-label="Enlarge: ${e(record.alt || caption)}"><span class="media-thumb"><img src="${e(record.path)}" alt="${e(record.alt || caption)}" loading="lazy"${record.width && record.height ? ` width="${record.width}" height="${record.height}"` : ''}><span class="media-enlarge" aria-hidden="true">↗</span></span><span class="media-copy"><span class="media-kind">${e(label)}</span><span class="media-caption">${e(caption)}</span>${date ? `<span class="media-date">${e(date)}</span>` : ''}</span></button></figure>`;
}

export function videoCard(record, propertyBase = '') {
  if (!record || record.type !== 'video') return '';
  if (record.provider !== 'youtube') return `<figure class="video-item"><video controls preload="metadata" aria-label="${e(record.alt || record.caption || 'Video')}"><source src="${e(record.path)}"></video><figcaption>${e(mediaCaption(record))}</figcaption></figure>`;
  const watch = safeHttpUrl(record.watchUrl), label = mediaLabel(record);
  const title = record.title || 'From the family video archive';
  const seconds = record.durationSeconds, duration = Number.isFinite(seconds) ? `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}` : '';
  const thumbnail = safeHttpUrl(record.thumbnailUrl);
  const artwork = `<span class="video-art" style="--media-ratio:${e(record.aspectRatio || '16 / 9')}">${thumbnail ? `<img src="${e(thumbnail)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="video-placeholder" aria-hidden="true">▶</span>'}<span class="video-play" aria-hidden="true">▶</span>${duration ? `<span class="video-duration">${duration}</span>` : ''}</span>`;
  const dogLinks = propertyBase ? (record.dogIds||[]).map(id=>id.replace(/^dog-/,'' )).filter(slug=>/^[a-z0-9-]+$/.test(slug)).map(slug=>`<a href="${e(propertyBase)}dogs/${e(slug)}/">Meet ${e(slug.charAt(0).toUpperCase()+slug.slice(1))} ↗</a>`).join('') : '';
  const storyLinks = propertyBase ? (record.storyIds||[]).filter(id=>/^[a-z0-9-]+$/.test(id)).map(id=>`<a href="${e(propertyBase)}stories/${e(id)}/">Related story ↗</a>`).join('') : '';
  return `<article class="media-card media-video ${record.orientation === 'portrait' ? 'media-vertical' : ''}" data-filter-item data-category="${e((record.dogIds || []).join(' ') || 'editorial')}" data-text="${e(title.toLowerCase())}">${record.embeddingAllowed !== false ? `<button type="button" class="media-open video-open" ${mediaAttributes(record)} aria-label="Open video: ${e(title)}">${artwork}<span class="media-copy"><span class="media-kind">${e(label)}</span><span class="media-caption video-title">${e(title)}</span></span></button>` : `<a class="video-external-card" href="${e(watch)}" target="_blank" rel="noopener noreferrer">${artwork}<span class="media-copy"><span class="media-kind">${e(label)}</span><span class="media-caption video-title">${e(title)}</span></span></a>`}<div class="video-credit">${dogLinks}${storyLinks}<span>${e(record.channel?.name || 'YouTube')}${record.publicationDate ? ` · ${e(record.publicationDate.slice(0,10))}` : ''}</span><a href="${e(watch)}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div></article>`;
}

export const mediaGrid = (records, propertyBase = '') => `<div class="media-grid" data-media-gallery>${records.map(m => m.type === 'video' ? videoCard(m, propertyBase) : imageCard(m)).join('')}</div>`;
