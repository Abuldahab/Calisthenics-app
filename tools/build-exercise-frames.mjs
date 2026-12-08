import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'app/assets/data/exercises.json')));
const out=path.join(root,'app/assets/frames');
fs.mkdirSync(out,{recursive:true});
const source=fs.readFileSync(path.join(root,'js/bodymap.js'),'utf8');
const ctx=vm.createContext({});
vm.runInContext(source.slice(source.indexOf('const SHAPES'),source.indexOf('let mapSide')),ctx);
vm.runInContext("const MCOL = s => s.xp ? '#ed7241' : '#9ba5ac'",ctx);
const anatomy=vm.runInContext(`(muscles)=>{
 const stats=Object.fromEntries([...Object.keys(SHAPES.front),...Object.keys(SHAPES.back)].map(k=>[k,{xp:muscles.includes(k)?1:0,week:0,rank:{idx:2,need:1,into:1}}]));
 const front=bodySvgMap('front',stats).replace('<svg ','<svg x="70" y="12" width="150" height="235" ');
 const back=bodySvgMap('back',stats).replace('<svg ','<svg x="215" y="12" width="150" height="235" ');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="432" height="260"><rect width="432" height="260" fill="#ece7de"/>'+front+back+'</svg>';
}`,ctx);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'tara-frames-'));
try {
 for(const clip of new Set(catalog.map(e=>e.clip).filter(Boolean))){
   for(const [i,t] of ['0.15','1.6'].entries()){
     const dest=path.join(out,clip+'-'+i+'.webp');
     execFileSync('ffmpeg',['-loglevel','error','-y','-ss',t,'-i',path.join(root,'videos','v_'+clip+'.mp4'),'-frames:v','1','-vf','crop=iw:ih*0.75:0:ih*0.13,scale=480:-2','-quality','82',dest]);
     if(!fs.statSync(dest).size) throw Error(dest);
   }
 }
 for(const group of new Set(catalog.filter(e=>!e.clip).map(e=>e.main.join('-')))){
   const svg=path.join(tmp,'map.svg');
   fs.writeFileSync(svg,anatomy(group.split('-')));
   execFileSync('ffmpeg',['-loglevel','error','-y','-i',svg,'-frames:v','1',path.join(out,'muscles-'+group+'.webp')]);
 }
} finally { fs.rmSync(tmp,{recursive:true,force:true}); }
console.log(catalog.filter(e=>e.clip).length+' entries with exercise frames; '+catalog.filter(e=>!e.clip).length+' with muscle focus illustrations');
