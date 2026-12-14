const fs=require('node:fs'),{chromium}=require('playwright');
const base='https://www.nabilbakour.com';
const paths=['/','/work','/about','/blueprintlab','/changelog','/status'];
const widths=[390,1440], output=[];
(async()=>{const browser=await chromium.launch({headless:true});try{
for(const route of paths)for(const width of widths){
const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
await ctx.route('**/*',r=>{const u=new URL(r.request().url());return ['GET','HEAD'].includes(r.request().method())&&u.origin===base&&!u.pathname.startsWith('/api/')?r.continue():r.abort();});
const page=await ctx.newPage(), media=new Map();
page.on('response',r=>{const u=new URL(r.url());const type=r.headers()['content-type']||'';if(/^(image|video|font)\//.test(type))media.set(u.pathname,{type,status:r.status()});});
try{
const response=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:25000});
await page.waitForTimeout(1100);
const structure=await page.evaluate(()=>{
const rect=e=>{const r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)};
const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&s.opacity!=='0';};
const describe=e=>{const s=getComputedStyle(e);return {tag:e.tagName.toLowerCase(),role:e.getAttribute('role'),rect:rect(e),display:s.display,position:s.position,flexDirection:s.flexDirection,gridTemplateColumns:s.gridTemplateColumns,gap:s.gap,padding:s.padding,borderRadius:s.borderRadius,overflow:s.overflow,background:s.backgroundColor,color:s.color,fontSize:s.fontSize,fontWeight:s.fontWeight,visible:visible(e)}};
const landmarks=[...document.querySelectorAll('header,nav,main,aside,footer,[role="main"],[role="navigation"],[role="dialog"]')].filter(visible).slice(0,30).map(describe);
const bodyChildren=[...document.body.children].filter(e=>!['SCRIPT','STYLE','LINK'].includes(e.tagName)).slice(0,15).map(describe);
const headings=[...document.querySelectorAll('h1,h2,h3')].filter(e=>visible(e)&&e.getBoundingClientRect().y<900).slice(0,20).map(describe);
const cards=[...document.querySelectorAll('article,[role="listitem"],li')].filter(e=>visible(e)&&e.getBoundingClientRect().y<900).slice(0,15).map(describe);
const buttons=[...document.querySelectorAll('button')].filter(e=>visible(e)&&e.getBoundingClientRect().y<900).slice(0,15).map(describe);
const imgs=[...document.images],video=[...document.querySelectorAll('video')];
const mediaSummary={images:imgs.length,visibleImages:imgs.filter(visible).length,loadedImages:imgs.filter(i=>i.complete&&i.naturalWidth>0).length,externalImages:imgs.filter(i=>{try{return new URL(i.currentSrc||i.src,location.href).origin!==location.origin;}catch{return false}}).length,video:video.length,svg:document.querySelectorAll('svg').length};
const links=[...new Set([...document.querySelectorAll('a[href]')].map(a=>{try{const u=new URL(a.href);return u.origin===location.origin?u.pathname:null}catch{return null}}).filter(x=>x&&/^\/[a-z0-9/_-]*$/i.test(x)))].sort().slice(0,100);
const root=getComputedStyle(document.documentElement), vars={};for(const k of ['--background','--foreground','--muted','--muted-foreground','--border','--radius','--primary','--secondary','--card']){const v=root.getPropertyValue(k).trim();if(v)vars[k]=v;}
const main=document.querySelector('main');return {landmarks,bodyChildren,headings,cards,buttons,mediaSummary,links,vars,mainChildren:main?[...main.children].filter(visible).slice(0,15).map(describe):[]};
});
const row={route,width,status:response.status(),structure,media:[...media.values()]};output.push(row);
console.log('LAYOUT',JSON.stringify({route,width,status:row.status,landmarks:structure.landmarks.map(({tag,rect,position,display,gap,padding})=>({tag,rect,position,display,gap,padding})),mainChildren:structure.mainChildren.slice(0,5).map(({tag,rect,display,gap,padding})=>({tag,rect,display,gap,padding})),headings:structure.headings.slice(0,4).map(({tag,rect,fontSize,fontWeight})=>({tag,rect,fontSize,fontWeight})),media:structure.mediaSummary,links:structure.links,vars:structure.vars}));
}catch(e){output.push({route,width,error:e.message.split('\n')[0]});console.log('ERROR',route,width,e.name);}
finally{await ctx.close();}
}
}finally{await browser.close();fs.mkdirSync('recovery-output',{recursive:true});fs.writeFileSync('recovery-output/layout-audit.json',JSON.stringify(output,null,2));}})().catch(e=>{console.error(e);process.exitCode=1;});
