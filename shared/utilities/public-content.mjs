import fs from 'node:fs';
import path from 'node:path';

export const escapeHtml = value => String(value ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

export const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
export const outputDir = 'dist';
export const isPublic = record => record.visibility === 'public';
export const safeHttpUrl = value => {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; }
  catch { return null; }
};

// A source file becomes public only when an approved public media record selects it.
export function publicAssetPath(value) {
  if (typeof value !== 'string' || !value.startsWith('/shared/assets/') || /[%?#\\]/.test(value)) return null;
  const target = path.resolve('.' + value);
  const boundary = path.resolve('shared/assets') + path.sep;
  if (!target.startsWith(boundary) || !/\.(?:webp|png|jpe?g|avif|svg|gif|mp4|webm)$/i.test(target)) return null;
  return target;
}

export function emitPublicMedia(records) {
  for (const record of records.filter(isPublic)) {
    if (record.provider === 'youtube') continue;
    const source = publicAssetPath(record.path);
    if (!source || !fs.existsSync(source) || !fs.statSync(source).isFile()) throw new Error(`Invalid public media file: ${record.id}`);
    const destination = path.join(outputDir, record.path.slice(1));
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(source, destination);
  }
}

export function configuredOrigin() {
  if (!process.env.SITE_URL) return null;
  const url = new URL(process.env.SITE_URL);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.');
  }
  return url;
}

// Use for default dog listings. Explicit user sorts and chronological collections take precedence.
export const orderDogs = dogs => [...dogs].sort((a, b) => a.displayOrder - b.displayOrder);
// Group dog-associated media by the first canonical dog, preserving media order within each group.
export function orderDogMedia(records, dogs) {
  const ranks = new Map(dogs.map(d => [d.id, d.displayOrder]));
  const rank = record => Math.min(Infinity, ...(record.dogIds || []).map(id => ranks.get(id) ?? Infinity));
  return [...records].sort((a, b) => rank(a) - rank(b));
}

// Sort only dog profile entries, retaining the positions of other navigation links.
export function orderDogNavigation(items, dogs, dogRoute) {
  const rank = new Map(dogs.map(d => [dogRoute(d), d.displayOrder]));
  const ordered = items.filter(item => rank.has(item.href)).sort((a, b) => rank.get(a.href) - rank.get(b.href));
  let index = 0;
  return items.map(item => rank.has(item.href) ? ordered[index++] : item);
}
