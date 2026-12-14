const fs=require('node:fs'),{chromium}=require('playwright'),{PNG}=require('pngjs');
const routes=['/','/work','/about','/blueprintlab','/changelog','/status'];
const widths=[390,1440], output=[], interactions=[];
const origin='https://www.nabilbakour.com', local='http://127.0.0.1:3000';
async function capture(browser,base,route,width){
 const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',serviceWorkers:'block'});
 const page=await ctx.newPage();const errors=[], failed=[], resources=new Set();
 page.on('response',r=>{const u=new URL(r.url());if(u.origin===base&&/\.(js|css|woff2?|png|jpe?g|webp|avif|svg|mp4|webm)$/.test(u.pathname))resources.add(u.pathname);});
 page.on('pageerror',e=>errors.push(e.name));page.on('requestfailed',r=>failed.push(r.resourceType()));
 // Public read-only navigation; never send writes, tracking calls, or external requests.
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());return ['GET','HEAD'].includes(r.request().method())&&u.origin===base&&!u.pathname.startsWith('/api/')?r.continue():r.abort();});
 try{
 const res=await page.goto(base+route,{waitUntil:'domcontentloaded',timeout:25000});
 await page.waitForTimeout(700);
 const metrics=await page.evaluate(()=>({title:document.title,headingCount:document.querySelectorAll('h1,h2,h3').length,links:document.querySelectorAll('a[href]').length,buttons:document.querySelectorAll('button').length,images:document.images.length,scrollHeight:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,fonts:document.fonts.status,canvas:document.querySelectorAll('canvas').length,style:(()=>{const b=getComputedStyle(document.body),h=document.querySelector('h1'),s=h?getComputedStyle(h):null;return {bodyFont:b.fontFamily,bodySize:b.fontSize,background:b.backgroundColor,color:b.color,headingSize:s?.fontSize,headingWeight:s?.fontWeight};})(),navCount:document.querySelectorAll('nav').length}));
 const screenshot=await page.screenshot({animations:'disabled',timeout:15000});
 return {status:res?.status(),finalPath:new URL(page.url()).pathname,metrics,errors,failed:failed.length,resources:[...resources].sort(),screenshot};
 }catch(e){return {error:e.name,message:String(e.message).split('\n')[0].slice(0,160)};}finally{await ctx.close();}
}
function difference(a,b){if(!a||!b)return null;const x=PNG.sync.read(a),y=PNG.sync.read(b);if(x.width!==y.width||x.height!==y.height)return null;let different=0,total=x.width*x.height;for(let i=0;i<x.data.length;i+=4)if(Math.max(...[0,1,2].map(c=>Math.abs(x.data[i+c]-y.data[i+c])))>20)different++;return +(different/total*100).toFixed(2);}
(async()=>{const browser=await chromium.launch({headless:true});try{
 for(const route of routes)for(const width of widths){
  const a=await capture(browser,origin,route,width),b=await capture(browser,local,route,width);
  const diff=difference(a.screenshot,b.screenshot);delete a.screenshot;delete b.screenshot;
  const row={route,width,original:a,reconstruction:b,pixel_difference_percent:diff};output.push(row);console.log('COMPARE',JSON.stringify(row));
 }
 const page=await browser.newPage();await page.goto(local+'/work');await page.getByRole('button',{name:/ReadAloud/}).click();await page.getByRole('dialog').waitFor();interactions.push({test:'local_lazy_dialog_open',pass:true});await page.keyboard.press('ArrowRight');await page.getByRole('heading',{name:'Sparknest'}).waitFor();interactions.push({test:'local_next_project_key',pass:true});await page.keyboard.press('ArrowLeft');await page.getByRole('heading',{name:'ReadAloud'}).waitFor();interactions.push({test:'local_previous_project_key',pass:true});await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'detached'});interactions.push({test:'local_escape_close',pass:true});await page.getByRole('searchbox',{name:'Find project'}).fill('Nectar');await page.getByRole('button',{name:/Nectar/}).waitFor();if(await page.getByRole('button',{name:/ReadAloud/}).count())throw Error('search failed');interactions.push({test:'local_project_search',pass:true});await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Changelog',exact:true}).click();await page.getByRole('heading',{name:'Changelog'}).waitFor();interactions.push({test:'local_client_navigation',pass:true});await page.close();
 }catch(e){interactions.push({test:'local_browser_smoke',pass:false,error:String(e.message).split('\n')[0]});process.exitCode=1;}finally{await browser.close();fs.mkdirSync('recovery-output',{recursive:true});fs.writeFileSync('recovery-output/browser-comparison.json',JSON.stringify({scope:'viewport-only; external requests and API writes blocked; no original interactions asserted',output,interactions},null,2));console.log('INTERACTIONS',JSON.stringify(interactions));}})().catch(e=>{console.error(e);process.exitCode=1;});
