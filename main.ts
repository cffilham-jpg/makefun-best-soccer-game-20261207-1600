import {cpSync,mkdirSync,readdirSync,lstatSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildDossier} from './vendor/makefun-game.ts';
const source=dirname(fileURLToPath(import.meta.url));
const output=resolve(process.env.MAKEFUN_OUTPUT_DIR||'/output');
const caps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:48*1024*1024,game_path_max_bytes:1000};
const refusals:string[]=[];
let count=0,bytes=0;
function inspectTree(dir:string,relative=''){for(const name of readdirSync(dir)){const path=join(dir,name),rel=relative?relative+'/'+name:name,st=lstatSync(path);count++;if(Buffer.byteLength(rel)>1000)refusals.push('game/'+rel+': path exceeds 1000 bytes');if(st.isDirectory())inspectTree(path,rel);else if(st.isFile())bytes+=st.size;else refusals.push('game/'+rel+': not a plain file or directory');}}
try{inspectTree(join(source,'game'));if(count>993)refusals.push(`game/: ${count} entries exceeds 993`);if(bytes>50331648)refusals.push(`game/: ${bytes} bytes exceeds 48 MiB`);const index=lstatSync(join(source,'game/index.html'));if(!index.isFile()||index.size>1048576)refusals.push('game/index.html: must be a regular file at most 1 MiB');}catch(e){refusals.push('game/: '+String(e));}
try{const shots=readdirSync(join(source,'screenshots')).filter(n=>!n.startsWith('.'));if(shots.length<3||shots.length>4)refusals.push('screenshots/: requires 3–4 images');for(const name of shots){const path=join(source,'screenshots',name),st=lstatSync(path);if(!st.isFile()||st.size>262144)refusals.push('screenshots/'+name+': must be a regular file at most 262144 bytes');if(!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name))refusals.push('screenshots/'+name+': invalid filename');if(st.isFile()){const b=readFileSync(path);if(!(b[0]===255&&b[1]===216&&b[2]===255)&&!b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))refusals.push('screenshots/'+name+': not PNG or JPEG');}}}catch(e){refusals.push('screenshots/: '+String(e));}
if(refusals.length){for(const refusal of refusals)console.error('Dossier refusal: '+refusal);process.exit(1);}
mkdirSync(output,{recursive:true});
for(const folder of ['game','screenshots']){rmSync(join(output,folder),{recursive:true,force:true});cpSync(join(source,folder),join(output,folder),{recursive:true});}
try{const dossier=buildDossier(output,caps);writeFileSync(join(output,'dossier.json'),dossier);console.log(`Dossier: ${dossier.byteLength} bytes; game: ${count} entries, ${bytes} bytes`);}catch(e){console.error('Dossier refusal: '+String(e));process.exit(1);}
