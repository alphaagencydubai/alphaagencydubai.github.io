import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read=f=>readFileSync(f,f.endsWith('.png')?'base64':'utf8');
const release=read('index.html').match(/data-release="([^"]+)"/)[1];
const files=Object.fromEntries(['index.html','ui.css','core.js','app.js','studio.js','books.js','tools.js','app.webmanifest','icon.png','small.png','touch.png'].map(f=>[f,read(f)]));
for(const [key,src] of Object.entries(files)){
 if(!src.length||key!=='index.html'&&!(files['index.html']+files['app.webmanifest']).includes(key+'?v='+release))throw Error(key)
}
const marker='// Generated below. Do not edit by hand.\n';
const base=read('sw.js').split(marker)[0];
if(!base.includes("function asset(path)"))throw Error("Missing worker");
writeFileSync('sw.js',base+marker+'const release='+JSON.stringify(release)+';\nconst files='+JSON.stringify(files)+';\n');
