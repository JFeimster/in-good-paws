import {imageCard,videoCard} from '../../../shared/components/galleries/media.mjs';
import { escapeHtml as e, safeHttpUrl } from '../../../shared/utilities/public-content.mjs';
import { dogs, media, stories, portrait, dogRoute, storyRoute, route, base, isIllustrative, relatedStories } from '../templates/content.mjs';

export const arrow = '<svg class="ui-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 11 11 5M5 5h6v6"/></svg>';
export const crown = '<svg viewBox="0 0 100 75" fill="none" aria-hidden="true"><path d="M13 58 7 18l26 21L48 5l18 31 26-22-8 44ZM16 69l64-1" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/></svg>';
export const paw = '<svg viewBox="0 0 64 64" aria-hidden="true" fill="currentColor"><ellipse cx="13" cy="24" rx="7" ry="10" transform="rotate(-25 13 24)"/><ellipse cx="27" cy="15" rx="7" ry="10"/><ellipse cx="43" cy="16" rx="7" ry="10"/><ellipse cx="55" cy="28" rx="7" ry="10" transform="rotate(25 55 28)"/><path d="M18 40c7-14 18-14 27 0 15 18 0 22-11 16-13 7-30 2-16-16Z"/></svg>';

export function image(record, { className = '', eager = false, sizes = '(max-width: 650px) 90vw, 30vw' } = {}) {
  if (!record) return `<div class="portrait-placeholder ${e(className)}" role="img" aria-label="Portrait not yet supplied">${paw}<span>Portrait to come</span></div>`;
  const candidates = (record.sources || []).filter(s => media.some(m => m.path === s.path));
  const srcset = candidates.length ? ` srcset="${candidates.map(s => `${e(s.path)} ${Number(s.width)}w`).join(', ')}" sizes="${e(sizes)}"` : '';
  return `<img class="${e(className)}" src="${e(record.path)}" alt="${e(record.alt || record.caption || 'Dog portrait')}"${srcset} ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async"${record.width && record.height ? ` width="${Number(record.width)}" height="${Number(record.height)}"` : ''}>`;
}

export function dogCard(dog, index = 0, { compact = false } = {}) {
  const art = portrait(dog);
  return `<article class="dog-card tone-${index % 3}${compact ? ' dog-card--compact' : ''}" data-filter-item data-name="${e(dog.name.toLowerCase())}" data-category="${art ? (isIllustrative(art) ? 'illustrated' : 'photograph') : 'awaiting'}" data-text="${e([dog.name, dog.editorialTitle, ...(dog.nicknames || [])].join(' ').toLowerCase())}">
    <a href="${dogRoute(dog)}" class="character-link"><div class="dog-art">${image(art)}<span class="card-serial" aria-hidden="true">${String(index + 1).padStart(2, '0')} / HOB</span>${index === 0 ? `<span class="card-crown">${crown}</span>` : ''}</div>
    <div class="dog-card-copy"><h3>${e(dog.name)}</h3><p class="editorial-title">${e(dog.editorialTitle || 'A story still being gathered')}</p><div class="card-bottom"><span>${art ? (isIllustrative(art) ? 'Illustrative portrait' : 'Family photograph') : 'Portrait pending'}</span><span class="round-arrow" aria-hidden="true">↗</span></div></div></a>
  </article>`;
}

export function storyCard(story, index = 0) {
  const linked = dogs.filter(d => (story.dogIds || []).includes(d.id));
  return `<article class="story-card story-tone-${index % 3}" data-filter-item data-category="${e(linked.map(d => d.id).join(' ') || 'unassigned')}" data-text="${e([story.title, story.publicationDate, ...linked.map(d => d.name)].join(' ').toLowerCase())}">
    <div class="story-meta"><span>Archive / ${String(index + 1).padStart(2, '0')}</span><span>${e(story.publicationDate || 'Owner-supplied')} ${['verified','owner-supplied'].includes(story.metadataStatus) ? '' : '· unverified'}</span></div>
    <h3><a href="${storyRoute(story)}">${e(story.title)}</a></h3><div class="story-bottom"><span>${story.body && ['verified','owner-supplied'].includes(story.metadataStatus) ? 'Read the story' : 'Original-source record'}</span><a href="${storyRoute(story)}" aria-label="Explore ${e(story.title)}">${arrow}</a></div></article>`;
}

export const galleryItem = record => imageCard(record);
export const videoItem = record => videoCard(record, base);

export function emptyState(title, copy, action = null) {
  return `<div class="empty-state"><span class="empty-mark" aria-hidden="true">✳</span><div><h3>${e(title)}</h3><p>${e(copy)}</p>${action ? `<a class="text-link" href="${e(action.href)}">${e(action.label)} ${arrow}</a>` : ''}</div></div>`;
}

export function filters({ name, placeholder = 'Search the archive', categories = [], query = 'q' }) {
  return `<form class="filters" role="search" data-filter-form><div class="filter-search"><label for="${e(name)}-search">${e(name)}</label><input id="${e(name)}-search" name="${e(query)}" type="search" placeholder="${e(placeholder)}" autocomplete="off"></div>${categories.length ? `<div class="filter-select"><label for="${e(name)}-category">Show</label><select id="${e(name)}-category" name="category"><option value="all">Everything</option>${categories.map(c => `<option value="${e(c.value)}">${e(c.label)}</option>`).join('')}</select></div>` : ''}<button class="button button--black" type="submit">Search ${arrow}</button><button type="reset" class="filter-reset">Reset</button><p data-filter-status role="status" aria-live="polite"></p></form>`;
}

const timelineDateFormat = new Intl.DateTimeFormat('en-US', {dateStyle: 'long', timeZone: 'UTC'});
function timelineDate(date) {
  return date ? `<time datetime="${e(date)}">${e(timelineDateFormat.format(new Date(`${date}T00:00:00Z`)))}</time>` : '<span>Date not recorded</span>';
}

export function timelineList(events) {
  return `<ol class="timeline-list">${events.map(event => {
    const eventStories = (event.storyIds || []).map(id => stories.find(story => story.id === id)).filter(Boolean);
    const eventImages = (event.mediaIds || []).map(id => media.find(record => record.id === id && record.type === 'image')).filter(Boolean);
    const eventDogs = dogs.filter(dog => (event.dogIds || []).includes(dog.id));
    const storyLinks = eventStories.map(story => `<li><a class="text-link" href="${e(storyRoute(story))}">${e(story.title)} ${arrow}</a></li>`).join('');
    const imageLinks = eventImages.map(record => `
      <li><a class="timeline-image-link" href="${e(record.path)}">
        ${image(record)}
        <span><strong>${e(record.editorialTitle || record.caption || 'Open image')}</strong>
          ${record.kind === 'archival-social-post-screenshot' && record.date ? `<small>Original Facebook post · ${timelineDate(record.date)}</small>` : ''}
          <span>Open image ${arrow}</span>
        </span>
      </a></li>`).join('');
    return `<li id="${e(event.id)}" tabindex="-1" data-filter-item data-category="${e(eventDogs.map(dog => dog.id).join(' '))}" data-text="${e([event.title,event.description,event.date,...eventDogs.map(dog=>dog.name)].join(' ').toLowerCase())}">
      <div class="timeline-date">${timelineDate(event.date)}${event.dateMeaning ? `<small>${e(event.dateMeaning)}</small>` : ''}</div>
      <div class="timeline-event">
        <h3>${e(event.title)}</h3>
        ${event.description ? `<p>${e(event.description)}</p>` : ''}
        ${storyLinks ? `<ul class="timeline-story-links" aria-label="Related stories">${storyLinks}</ul>` : ''}
        ${imageLinks ? `<ul class="timeline-image-links" aria-label="Source images">${imageLinks}</ul>` : ''}
        ${eventDogs.map(dog => `<a class="text-link" href="${dogRoute(dog)}">${e(dog.name)} ${arrow}</a>`).join('')}
      </div>
    </li>`;
  }).join('')}</ol>`;
}

export function associatedStories(dog) {
  const matches = relatedStories(dog);
  return matches.length ? `<section class="section"><div class="section-heading"><p class="eyebrow">From the Chronicles</p><h2>${e(dog.name)} in print.</h2></div><div class="story-grid">${matches.map(storyCard).join('')}</div></section>` : '';
}

export function sourceLink(story) {
  const href = safeHttpUrl(story.sourceUrl);
  return href ? `<a class="button button--red" href="${e(href)}" target="_blank" rel="noopener noreferrer">Read the original ${arrow}</a>` : '';
}
