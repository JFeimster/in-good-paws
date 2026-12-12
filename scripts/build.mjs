import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'); process.chdir(root);
const dist=path.join(root,'dist'); fs.rmSync(dist,{recursive:true,force:true});fs.mkdirSync(dist,{recursive:true});
const properties=JSON.parse(fs.readFileSync('registries/properties.json','utf8'));
const allowed=new Set(['.html','.css','.js','.mjs','.json','.svg','.png','.jpg','.jpeg','.webp','.gif','.avif','.ico','.woff','.woff2','.mp4','.webm']);
function copy(dir,out){if(!fs.existsSync(dir))return;for(const entry of fs.readdirSync(dir,{withFileTypes:true})){if(entry.name.startsWith('.') || ['property.json','README.md','components','templates'].includes(entry.name))continue;const src=path.join(dir,entry.name),dst=path.join(out,entry.name);if(entry.isSymbolicLink())continue;if(entry.isDirectory()){fs.mkdirSync(dst,{recursive:true});copy(src,dst)}else if(allowed.has(path.extname(entry.name).toLowerCase())){fs.mkdirSync(path.dirname(dst),{recursive:true});if(entry.name.endsWith('.html') && src.split(path.sep).includes('variations')){let html=fs.readFileSync(src,'utf8');if(!/<meta\s+name=["']robots["']/i.test(html)) html=html.replace(/<head([^>]*)>/i,'<head$1><meta name="robots" content="noindex, follow">');fs.writeFileSync(dst,html)}else fs.copyFileSync(src,dst)}}}
for(const p of properties){if(!['implemented','prototype'].includes(p.status)||!p.public||p.id==='property-portal')continue;const src=path.join('apps',p.slug);if(!fs.existsSync(path.join(src,'index.html')))throw Error(`Missing implemented entry: ${src}/index.html`);copy(src,path.join(dist,p.slug==='portal'?'':p.slug))}
// Development-only route. Keep the property registry's planned status intact: a normal
// `npm run build` (including Vercel builds) must not publish the community prototype.
if(process.argv.includes('--local-goodest') && properties.find(p=>p.id==='property-goodest-company')?.status==='planned'){
  const goodest=properties.find(p=>p.id==='property-goodest-company');
  if(!goodest || goodest.slug!=='goodest-company' || goodest.primaryThemeId!=='theme-20' || goodest.route!=='/goodest-company/'){
    throw Error('Goodest Company property/Theme 20 registration does not match the expected local route');
  }
  const source=path.join('apps',goodest.slug);
  if(!fs.existsSync(path.join(source,'index.html'))) throw Error(`Missing local preview entry: ${source}/index.html`);
  copy(source,path.join(dist,goodest.slug));
  console.log('Included local-only /goodest-company/ in the development build.');
}
// Emit only the shared browser assets used by the implemented properties.
for(const name of ['media.css','media-viewer.js']) { const destination=path.join(dist,'shared/components/galleries',name);fs.mkdirSync(path.dirname(destination),{recursive:true});fs.copyFileSync(path.join('shared/components/galleries',name),destination); }
// Emit only media explicitly selected by the property renderer.
const render=spawnSync(process.execPath,['apps/memento-canis/templates/render.mjs'],{stdio:'inherit',env:process.env}); if(render.status!==0) process.exit(render.status||1);
const boxer=spawnSync(process.execPath,['apps/house-of-boxer/templates/render.mjs'],{stdio:'inherit',env:process.env}); if(boxer.status!==0) process.exit(boxer.status||1);
const portal=spawnSync(process.execPath,['apps/portal/templates/render.mjs'],{stdio:'inherit',env:process.env}); if(portal.status!==0) process.exit(portal.status||1);
const sitemap=spawnSync(process.execPath,['scripts/generate-sitemap.mjs'],{stdio:'inherit'}); if(sitemap.status!==0) process.exit(sitemap.status||1);
console.log('Built public properties in dist/');
