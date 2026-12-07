import fs from 'node:fs';
import {escapeHtml as e} from './public-content.mjs';
// Imported WordPress bodies are sanitized by the local importer. Ginger's source is Markdown.
export function articleBody(story) {
  if (!story.body || !/^shared\/content\/articles\/[a-z0-9-]+\.md$/.test(story.body) || !fs.existsSync(story.body)) return '';
  const content=fs.readFileSync(story.body,'utf8');
  if (story.bodyFormat!=='markdown') return content;
  const inline=s=>e(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
  return content.trim().split(/\n\s*\n/).map(block=>block.startsWith('>') ? '<blockquote>'+block.split('\n').map(x=>inline(x.replace(/^>\s?/,''))).join('<br>')+'</blockquote>' : '<p>'+block.split('\n').map(inline).join('<br>')+'</p>').join('\n');
}
