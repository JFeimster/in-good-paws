import { readJson, isPublic, publicAssetPath, orderDogs } from '../../../shared/utilities/public-content.mjs';

export const propertyId = 'property-house-of-boxer';
export const properties = readJson('registries/properties.json');
export const property = properties.find(p => p.id === propertyId);
export const theme = readJson('registries/themes.json').find(t => t.id === property.primaryThemeId);
export const navigation = readJson('registries/navigation.json').find(n => n.propertyId === propertyId);
export const experiences = readJson('registries/experiences.json').filter(e => e.propertyIds.includes(propertyId));
export const variations = readJson('registries/variations.json').filter(v => v.propertyId === propertyId);
export const themes = readJson('registries/themes.json');
export const dogs = orderDogs(readJson('shared/data/dogs.json').filter(d => d.visibility !== 'private'));
export const stories = readJson('shared/data/stories.json').filter(s => s.visibility !== 'private');
export const media = readJson('shared/data/media.json').filter(m => isPublic(m) && (m.provider === 'youtube' || publicAssetPath(m.path)) && !m.id.startsWith('media-concept-'));
export const timelines = readJson('shared/data/timelines.json').filter(t => isPublic(t) && t.verificationStatus === 'verified');
export const collections = readJson('shared/data/collections.json').filter(c => (c.propertyIds || []).includes(propertyId));
export const tributes = readJson('shared/data/tributes.json').filter(t => isPublic(t) && t.verificationStatus === 'verified');
export const base = property.route;
export const route = suffix => base + suffix;
export const dogRoute = dog => route(`dogs/${dog.slug}/`);
export const storyRoute = story => route(`stories/${story.slug || story.id}/`);
export const relatedStories = dog => stories.filter(s => (s.dogIds || []).includes(dog.id) || (dog.storyIds || []).includes(s.id));
export const dogMedia = dog => media.filter(m => (m.dogIds || []).includes(dog.id));
export const portrait = dog => dogMedia(dog).find(m => m.id === dog.primaryPortraitMediaId) || dogMedia(dog).find(m => m.type === 'image' && m.provenance !== 'generated concept imagery from original homepage')
  || dogMedia(dog).find(m => m.type === 'image');
export const isIllustrative = media => media?.kind === 'illustration' || /concept|generat|illustrat/i.test(media?.provenance || '');
export const hero = media.find(m => m.id === 'media-house-of-boxer-editorial-hero');
export const dogEvents = dog => timelines.filter(t => (t.dogIds || []).includes(dog.id) || (dog.timelineEventIds || []).includes(t.id));
export const publicProperties = properties.filter(p => p.public && ['implemented', 'prototype'].includes(p.status));
export const verifiedMemorialDogs = dogs.filter(d => d.lifeStatus === 'deceased' && d.lifeStatusVerified === true);
