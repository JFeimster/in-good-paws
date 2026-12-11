/** Dependency-free source checks for the local Goodest Company preview. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'apps/goodest-company');
const html = fs.readFileSync(path.join(source, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(source, 'css/site.css'), 'utf8');
const js = fs.readFileSync(path.join(source, 'js/site.js'), 'utf8');
const issues = [];
const requireText = (content, pattern, label) => {if(!pattern.test(content)) issues.push(`Missing ${label}`);};
for(const name of ['main','hero-title','pack','story','featured','spotlights','society','community','preview-dialog']) requireText(html, new RegExp(`\\bid="${name}"`), `element ${name}`);
for(const label of ['Create a profile','Browse the pack','Featured dogs','Weekly spotlights','The Slobber Society','Add your dog']) requireText(html,new RegExp(label,'i'),`section label ${label}`);
requireText(html,/name="robots" content="noindex, nofollow"/,'non-indexable preview');
requireText(html,/Demo profiles/,'demo profile disclosure');
requireText(html,/membership concept|membership preview/i,'membership future-offering disclosure');
requireText(js,/dialog\.showModal\(\)/,'working dialog');
requireText(js,/searchInput\.addEventListener\('input'/,'demo search');
requireText(css,/@media\(max-width:540px\)/,'mobile layout');
for(const [,value] of html.matchAll(/\b(?:src|href)="(\/goodest-company\/[^"#?]+)"/g)){
 const filepath=path.join(source, value.slice('/goodest-company/'.length));
 if(!fs.existsSync(filepath)) issues.push(`Missing local asset ${value}`);
}
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
for(const [,hash] of html.matchAll(/\bhref="#([^"\s]+)"/g)) if(!ids.has(hash)) issues.push(`Broken local anchor #${hash}`);
const previews = fs.readdirSync(path.join(source,'assets')).filter(f=>f.endsWith('.webp'));
if(previews.length !== 10) issues.push(`Expected 10 individually cropped demo assets, saw ${previews.length}`);
for(const term of [/\b(?:payments?|checkout|subscriptions?)\s*:\s*true\b/i,/\b(?:uploads?|authentication)\s*:\s*enabled\b/i]) if(term.test(html+js)) issues.push('Future feature misrepresented as available');
if(issues.length){for(const issue of issues) console.error('FAIL',issue);process.exit(1)}
console.log(`Goodest Company frontend verified: anchors, navigation resources, 10 media files, disclosures, interactive hooks, responsive styles. Demo disclosures and responsive source checks passed.`);
