import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');process.chdir(root);let errors=[],warnings=[];const read=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){errors.push(`${f}: ${e.message}`);return []}};
const registryFiles=fs.readdirSync('registries').filter(f=>f.endsWith('.json'));const dataFiles=fs.readdirSync('shared/data').filter(f=>f.endsWith('.json'));const all={};for(const f of registryFiles)all[f]=read('registries/'+f);for(const f of dataFiles)all['data/'+f]=read('shared/data/'+f);for(const f of fs.readdirSync('schemas'))if(f.endsWith('.json'))read('schemas/'+f);
const ids=new Set();for(const [name,records] of Object.entries(all)){if(!Array.isArray(records)){errors.push(`${name} must be an array`);continue}for(const x of records){if(!x.id){errors.push(`${name}: missing id`);continue}if(ids.has(x.id))errors.push(`Duplicate ID ${x.id}`);ids.add(x.id)}}
// Video IDs identify canonical media independent of the supplied YouTube URL form.
const youtubeIds=new Set();
for(const m of all['data/media.json']||[]){
  if(m.provider!=='youtube')continue;
  if(!/^[A-Za-z0-9_-]{11}$/.test(m.videoId||''))errors.push(`${m.id}: invalid YouTube video ID`);
  if(youtubeIds.has(m.videoId))errors.push(`${m.id}: duplicate YouTube video ID ${m.videoId}`);
  youtubeIds.add(m.videoId);
}
// Canonical order is explicit and unique, independent of registry array position.
const dogs=all['data/dogs.json']||[];
const dogOrders=new Set();
for(const dog of dogs){
  if(!Number.isInteger(dog.displayOrder)||dog.displayOrder<1)errors.push(`${dog.id}: displayOrder must be a positive integer`);
  if(dogOrders.has(dog.displayOrder))errors.push(`${dog.id}: duplicate displayOrder ${dog.displayOrder}`);
  dogOrders.add(dog.displayOrder);
}
const expectedDogs=['hercules','ginger','coco','brutus','cookie'];
const actualDogs=[...dogs].sort((a,b)=>a.displayOrder-b.displayOrder).filter(d=>expectedDogs.includes(d.slug)).map(d=>d.slug);
if(actualDogs.join(',')!==expectedDogs.join(','))errors.push('Canonical dog display order is incorrect');
for(const [file,selector] of [['dist/memento-canis/index.html','/memento-canis/dogs/'],['dist/memento-canis/dogs/index.html','/memento-canis/dogs/'],['dist/house-of-boxer/index.html','/house-of-boxer/dogs/'],['dist/house-of-boxer/pack/index.html','/house-of-boxer/dogs/']]){
  if(!fs.existsSync(file))continue;
  const html=fs.readFileSync(file,'utf8');
  const positions=expectedDogs.map(slug=>html.indexOf(`href="${selector}${slug}/"`));
  if(positions.some(x=>x<0)||positions.some((x,i)=>i>0&&x<=positions[i-1]))errors.push(`${file}: dog listing is missing or out of canonical order`);
}
// Check the rendered main content separately from navigation, plus dog-associated galleries.
for(const file of ['dist/memento-canis/index.html','dist/memento-canis/dogs/index.html','dist/house-of-boxer/index.html','dist/house-of-boxer/pack/index.html']){
  if(!fs.existsSync(file))continue;
  const main=fs.readFileSync(file,'utf8').split('<main')[1]?.split('</main>')[0]||'';
  const positions=expectedDogs.map(slug=>main.search(new RegExp(`href="/[^" ]+/dogs/${slug}/"`)));
  if(positions.some(x=>x<0)||positions.some((x,i)=>i>0&&x<=positions[i-1]))errors.push(`${file}: main dog cards out of order`);
}
for(const file of ['dist/memento-canis/gallery/index.html','dist/house-of-boxer/gallery/index.html']){
  if(!fs.existsSync(file))continue;
  const html=fs.readFileSync(file,'utf8');
  const media=all['data/media.json']||[];
  const portrait=slug=>media.find(m=>m.id===dogs.find(d=>d.slug===slug)?.primaryPortraitMediaId);
  const coco=portrait('coco'),brutus=portrait('brutus');
  if(!coco||!brutus||html.indexOf(coco.path)<0||html.indexOf(brutus.path)<0||html.indexOf(coco.path)>html.indexOf(brutus.path))errors.push(`${file}: authentic Coco portrait must precede Brutus`);
}
for(const m of all['data/media.json']||[]){
  if(m.visibility==='private' && m.path && fs.existsSync(path.join('dist',m.path.slice(1))))errors.push(`${m.id}: private media leaked into dist`);
}
const props=all['properties.json']||[],themes=all['themes.json']||[],variations=all['variations.json']||[],experiences=all['experiences.json']||[];const propids=new Set(props.map(x=>x.id)),themeids=new Set(themes.map(x=>x.id)),vids=new Set(variations.map(x=>x.id)),eids=new Set(experiences.map(x=>x.id)),routes=new Set();
for(const p of props){if(!themeids.has(p.primaryThemeId))errors.push(`${p.id}: missing theme`);for(const id of p.variationIds)if(!vids.has(id))errors.push(`${p.id}: missing variation ${id}`);for(const id of p.experienceIds)if(!eids.has(id))errors.push(`${p.id}: missing experience ${id}`);if(routes.has(p.route))errors.push(`Duplicate route ${p.route}`);routes.add(p.route);if(['prototype','implemented'].includes(p.status)&&p.public&&!fs.existsSync(path.join('dist',p.slug==='portal'?'':p.slug,'index.html')))errors.push(`Missing built route ${p.route}`)}
for(const v of variations)if(!propids.has(v.propertyId)||!themeids.has(v.themeId))errors.push(`${v.id}: invalid relationship`);for(const e of experiences)for(const id of e.propertyIds)if(!propids.has(id))errors.push(`${e.id}: invalid property ${id}`);for(const t of themes){for(const id of t.associatedPropertyIds)if(!propids.has(id))errors.push(`${t.id}: invalid property ${id}`);if(t.referenceImage&&!fs.existsSync(t.referenceImage))errors.push(`${t.id}: missing reference ${t.referenceImage}`);if(!t.referenceImage)warnings.push(`${t.id}: optional reference missing`)}
function walk(dir){if(!fs.existsSync(dir))return [];return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}const dist=path.resolve('dist');for(const file of walk(dist).filter(f=>f.endsWith('.html'))){const html=fs.readFileSync(file,'utf8');const idsIn=new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(m=>m[1]));for(const m of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)){let link=m[1];if(/^(?:[a-z][a-z\d+.-]*:|\/\/|\$|\{|<)/i.test(link))continue;if(link.startsWith('#')){if(link.length>1&&!idsIn.has(link.slice(1)))errors.push(`${file}: missing anchor ${link}`);continue}try{let u=new URL(link,'http://local/'+path.relative(dist,path.dirname(file)).replaceAll('\\','/')+'/');let target=path.resolve(dist,'.'+decodeURIComponent(u.pathname));if(target!==dist&&!target.startsWith(dist+path.sep)){errors.push(`${file}: unsafe link ${link}`);continue}if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');if(!fs.existsSync(target))errors.push(`${file}: broken link ${link}`)}catch{errors.push(`${file}: invalid link ${link}`)}}}
for(const w of warnings)console.warn('Warning:',w);for(const e of errors)console.error('Error:',e);if(errors.length)process.exit(1);console.log(`Validated ${registryFiles.length} registries, ${dataFiles.length} data files and built links.`);
