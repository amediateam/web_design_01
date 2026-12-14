import fs from 'node:fs';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {detailPaths} from '../src/data/observed-routes.mjs';
const require=createRequire(import.meta.url);
const {parse}=require('parse5');
const base='https://www.nabilbakour.com';
const all=['/','/work','/about','/blueprintlab','/changelog','/status',...detailPaths];
const attrs=n=>Object.fromEntries((n.attrs||[]).map(a=>[a.name,a.value]));
function* nodes(n){if(!n||['script','style','template','noscript'].includes(n.tagName))return;yield n;for(const c of n.childNodes||[])yield* nodes(c);}
const count=(ns,t)=>ns.filter(n=>n.tagName===t).length;
function safeHost(v){try{const u=new URL(v,base);return ['https:','http:'].includes(u.protocol)?u.hostname:null}catch{return null}}
function inspect(html,route){const tree=parse(html);const doc=[...nodes(tree)];const main=doc.find(n=>n.tagName==='main')||doc.find(n=>attrs(n).role==='main');const ns=main?[...nodes(main)]:[];
const tags=['h1','h2','h3','p','article','section','figure','figcaption','img','video','audio','iframe','canvas','svg','button','a','ul','ol','li','pre','blockquote','table','time'];
const counts=Object.fromEntries(tags.map(t=>[t,count(ns,t)]));
const media=ns.filter(n=>['img','video','source','audio','iframe'].includes(n.tagName)).map(n=>{const a=attrs(n);const w=Number(a.width),h=Number(a.height);return {kind:n.tagName,host:safeHost(a.src||a.poster||a.srcset?.split(/\s+/)[0]),ratio:w>0&&h>0?+(w/h).toFixed(3):null,loading:a.loading||null,controls:Object.hasOwn(a,'controls')};});
const hosts={};for(const m of media)if(m.host)hosts[m.host]=(hosts[m.host]||0)+1;
const children=(main?.childNodes||[]).filter(n=>n.tagName).map(n=>n.tagName);
const sectionRoots=ns.filter(n=>['article','section','figure'].includes(n.tagName)).slice(0,40).map(n=>{const child=[...nodes(n)];return {kind:n.tagName,headings:count(child,'h1')+count(child,'h2')+count(child,'h3'),paragraphs:count(child,'p'),images:count(child,'img'),videos:count(child,'video')};});
return {route,mainFound:!!main,counts,children,sectionRoots,hosts,mediaRatios:media.filter(m=>m.ratio!==null).map(m=>({kind:m.kind,ratio:m.ratio})).slice(0,40),mainTextChars:ns.filter(n=>n.nodeName==='#text').reduce((a,n)=>a+(n.value||'').trim().length,0),documentCounts:{images:count(doc,'img'),videos:count(doc,'video')},hash:crypto.createHash('sha256').update(html).digest('hex')};}
async function fetchOne(route){try{const r=await fetch(base+route,{redirect:'manual',signal:AbortSignal.timeout(20000)});if(r.status!==200||!(r.headers.get('content-type')||'').includes('text/html'))return {route,status:r.status,error:'non_html_or_non_200'};const html=await r.text();if(Buffer.byteLength(html)>8*1024*1024)return {route,status:r.status,error:'html_too_large'};return {...inspect(html,route),status:r.status,bytes:Buffer.byteLength(html)};}catch(e){return {route,error:e.name};}}
const rows=[];for(let i=0;i<all.length;i+=3){rows.push(...await Promise.all(all.slice(i,i+3).map(fetchOne)));await new Promise(r=>setTimeout(r,300));}
fs.mkdirSync('recovery-output',{recursive:true});fs.writeFileSync('recovery-output/content-audit-v4.json',JSON.stringify(rows,null,2));
const ok=rows.filter(r=>r.status===200&&r.mainFound&&!r.error);const hosts={};for(const r of ok)for(const [h,n] of Object.entries(r.hosts))hosts[h]=(hosts[h]||0)+n;
console.log('CONTENT_SUMMARY',JSON.stringify({attempted:rows.length,success:ok.length,failed:rows.filter(r=>!ok.includes(r)).map(r=>({route:r.route,error:r.error,status:r.status})),hosts,uniqueHashes:new Set(ok.map(r=>r.hash)).size}));
for(const r of ok)console.log('PAGE_STRUCTURE',JSON.stringify({route:r.route,counts:r.counts,children:r.children,ratios:r.mediaRatios.slice(0,8),chars:r.mainTextChars,hosts:Object.keys(r.hosts)}));
if(ok.length!==all.length)process.exitCode=1;
