const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({headless:true});let passed=0;try{
const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'});const base='http://127.0.0.1:3000';const check=async(n,f)=>{await f();passed++;console.log('V5_CHECK',n)};
const drag=async(loc,dx,dy=0)=>{await loc.scrollIntoViewIfNeeded();const r=await loc.boundingBox();const x=r.x+r.width/2,y=r.y+r.height/2;await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+dx,y+dy,{steps:5});await page.mouse.up();};
await page.goto(base+'/work/dakira');const surface=page.getByLabel('Media swipe area',{exact:true});const media=n=>page.getByRole('img',{name:'Media '+n+' of 4 · pending'});
await check('media_drag_next',async()=>{await drag(surface,-85);await media(2).waitFor();});
await check('media_drag_previous',async()=>{await drag(surface,85);await media(1).waitFor();});
await check('media_short_drag_ignored',async()=>{await drag(surface,-20);await media(1).waitFor();});
await check('media_vertical_drag_ignored',async()=>{await drag(surface,-20,85);await media(1).waitFor();});
await check('media_boundary_no_wrap',async()=>{await drag(surface,85);await media(1).waitFor();});
await check('pointer_cancel_resets',async()=>{await surface.dispatchEvent('pointercancel',{pointerId:1});if(await surface.getAttribute('data-dragging')!=='false')throw Error('gesture active');});
await page.goto(base+'/work');await page.getByRole('button',{name:/ReadAloud/}).click();const dialog=page.getByRole('dialog');await dialog.waitFor();const project=dialog.getByLabel('Project swipe area',{exact:true});
await check('project_swipe_next',async()=>{await drag(project,-85);await dialog.getByRole('heading',{name:'Sparknest'}).waitFor();});
await check('project_swipe_previous',async()=>{await drag(project,85);await dialog.getByRole('heading',{name:'ReadAloud'}).waitFor();});
await check('project_escape_close',async()=>{await page.keyboard.press('Escape');await dialog.waitFor({state:'detached'});});
await check('canvas_diagnostic',async()=>{await page.goto(base+'/recovery-diagnostics');const c=page.locator('canvas[data-ready=true]');await c.waitFor();const ok=await c.evaluate(e=>e.width>0&&e.height>0&&e.getContext('2d').getImageData(1,1,1,1).data[3]===255);if(!ok)throw Error('canvas not drawn');});
await check('canvas_resize',async()=>{const c=page.locator('canvas');const before=await c.evaluate(e=>e.width);await page.setViewportSize({width:640,height:900});await page.waitForFunction(b=>document.querySelector('canvas').width>b,before);});
console.log('V5_LOCAL_TOTAL',passed);
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
