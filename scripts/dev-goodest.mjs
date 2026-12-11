/** Isolated, local-only preview. Never modifies dist/ or production registries. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'apps', 'goodest-company');
const dist = path.join(root, 'dist');
const port = Number(process.env.PORT || 3897);
const host = '127.0.0.1';
const mimes = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer((req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,`http://${host}`).pathname);
  const ours=pathname==='/goodest-company'||pathname.startsWith('/goodest-company/');
  if(pathname==='/goodest-company'){res.writeHead(308,{Location:'/goodest-company/'}).end();return;}
  const base=ours?source:dist,relative=ours?pathname.slice('/goodest-company/'.length):pathname.replace(/^\//,'');
  let file=path.resolve(base,relative);
  if(file!==base&&!file.startsWith(base+path.sep)){res.writeHead(403).end();return;}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404,{'Content-Type':'text/plain'}).end('Not found');return;}
  res.writeHead(200,{'Content-Type':mimes[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'});
  fs.createReadStream(file).pipe(res);
 }catch{res.writeHead(400).end('Bad request');}
}).listen(port,host,()=>console.log(`Goodest Company local preview http://${host}:${port}/goodest-company/; other routes served unchanged from dist/ when present`));
