const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),acorn=require('acorn');
const root=process.argv[2]||'recovery-output', report=JSON.parse(fs.readFileSync(path.join(root,'report.json')));
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const key=n=>n?.name??n?.value;
const uniq=a=>[...new Set(a)].sort();
function walk(n,f){if(!n||typeof n!=='object')return;if(n.type)f(n);for(const [k,v] of Object.entries(n)){if(['start','end','loc'].includes(k))continue;if(Array.isArray(v))v.forEach(x=>walk(x,f));else if(v&&typeof v==='object')walk(v,f);}}
const allowed=new Set('getContext requestAnimationFrame cancelAnimationFrame drawImage clearRect fillRect setTransform scale translate rotate measureText play pause load currentTime duration muted volume playbackRate requestFullscreen exitFullscreen setPointerCapture releasePointerCapture hasPointerCapture addEventListener removeEventListener preventDefault stopPropagation push replace back useRouter usePathname useSearchParams useState useRef useEffect useLayoutEffect useMemo useCallback useReducer useTransition animate stop scrollTo scrollIntoView getBoundingClientRect observe disconnect matchMedia createElement jsx jsxs'.split(' '));
const eventNames=new Set('pointerdown pointermove pointerup pointercancel lostpointercapture touchstart touchmove touchend touchcancel mousedown mousemove mouseup wheel keydown keyup click dragstart dragend visibilitychange resize scroll play pause ended timeupdate loadedmetadata error'.split(' '));
const tags=new Set('canvas video audio img dialog button a section article figure'.split(' '));
const groups={gesture:/Pointer|Touch|Drag|Swipe|Wheel|pointer|touch|drag|wheel|setPointerCapture/,media:/^(video|audio|play|pause|load|currentTime|duration|muted|volume|playbackRate|onPlay|onPause|onEnded|onTimeUpdate|onLoadedMetadata|onVolumeChange)$/,canvas:/^(canvas|getContext|drawImage|clearRect|fillRect|setTransform|measureText)$/,navigation:/^(useRouter|usePathname|useSearchParams|push|replace|back|onNext|onPrevious|onCloseProject)$/,motion:/^(animate|requestAnimationFrame|cancelAnimationFrame|onAnimationStart|onAnimationComplete|onTransitionEnd|onDrag|onDragEnd)$/,keyboard:/Key|keydown|keyup/};
const declarations=[],errors=[];
for(const a of report.assets.filter(x=>/\.js(?:\?|$)/.test(x.url))){try{
const src=fs.readFileSync(path.join(root,a.file),'utf8'),ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script'});
walk(ast,n=>{if(n.type!=='CallExpression'||n.callee.type!=='MemberExpression'||key(n.callee.property)!=='push')return;const z=n.arguments[0];if(z?.type!=='ArrayExpression'||z.elements[0]?.type!=='ArrayExpression'||z.elements[1]?.type!=='ObjectExpression')return;
for(const p of z.elements[1].properties){const fn=p.value,id=key(p.key);if(!['FunctionExpression','ArrowFunctionExpression'].includes(fn?.type)||!Number.isInteger(Number(id)))continue;
const requireName=fn.params[2]?.name,imports=[],lazy=[],signals=[],jsx=[],events=[],routeHints=[];
walk(fn.body,x=>{
if(x.type==='CallExpression'){const c=x.callee.type==='SequenceExpression'?x.callee.expressions.at(-1):x.callee;const k=c.type==='MemberExpression'?key(c.property):c.name;
if(c.type==='Identifier'&&c.name===requireName&&Number.isInteger(x.arguments[0]?.value))imports.push(x.arguments[0].value);
if(c.type==='MemberExpression'&&c.object.name===requireName&&k==='e'&&Number.isInteger(x.arguments[0]?.value))lazy.push(x.arguments[0].value);
if(allowed.has(k))signals.push(k);
if(['jsx','jsxs','createElement'].includes(k)&&tags.has(x.arguments[0]?.value))jsx.push(x.arguments[0].value);
if(['addEventListener','removeEventListener'].includes(k)&&eventNames.has(x.arguments[0]?.value))events.push(x.arguments[0].value);}
if(x.type==='MemberExpression'&&allowed.has(key(x.property)))signals.push(key(x.property));
if(x.type==='Property'&&/^on[A-Z][A-Za-z0-9]{0,40}$/.test(String(key(x.key))))events.push(String(key(x.key)));
if(x.type==='Literal'&&typeof x.value==='string'&&/^\/(?:work|about|blueprintlab|changelog|status|api)(?:\/[a-zA-Z0-9_-]+)*$/.test(x.value))routeHints.push(x.value);
});
const all=uniq([...signals,...jsx,...events]),families=Object.entries(groups).filter(([,re])=>all.some(s=>re.test(s))).map(([name])=>name);
declarations.push({id:Number(id),chunk:new URL(a.url).pathname,sha256:hash(src.slice(fn.start,fn.end)),bytes:Buffer.byteLength(src.slice(fn.start,fn.end)),imports:uniq(imports),lazy:uniq(lazy),signals:uniq(signals),jsx:uniq(jsx),events:uniq(events),families,routeHints:uniq(routeHints)});
}});
}catch(e){errors.push({url:a.url,error:e.name});}}
const byId=new Map();for(const d of declarations){if(!byId.has(d.id))byId.set(d.id,[]);byId.get(d.id).push(d);}
const modules=[...byId].sort((a,b)=>a[0]-b[0]).map(([id,ds])=>{const families=uniq(ds.flatMap(d=>d.families)),routeHints=uniq(ds.flatMap(d=>d.routeHints)),imports=uniq(ds.flatMap(d=>d.imports));return {id,classification:routeHints.length?'route_literal_candidate':families.length?'interaction_candidate':'unclassified',families,routeHints,imports,missingImports:imports.filter(x=>!byId.has(x)),variants:uniq(ds.map(d=>d.sha256)).length,declarations:ds};});
const summary={declarations:declarations.length,unique:modules.length,parseErrors:errors,classes:{},families:{},dependencyEdges:modules.reduce((n,m)=>n+m.imports.length,0),unresolvedEdges:modules.reduce((n,m)=>n+m.missingImports.length,0),conflictingIds:modules.filter(m=>m.variants>1).map(m=>m.id)};
for(const m of modules){summary.classes[m.classification]=(summary.classes[m.classification]||0)+1;for(const f of m.families)summary.families[f]=(summary.families[f]||0)+1;}
fs.writeFileSync(path.join(root,'semantic-v5.json'),JSON.stringify({summary,modules},null,2));
console.log('SEMANTIC_V5',JSON.stringify(summary));
for(const m of modules.filter(m=>m.routeHints.length||[12580,32649,85166,91322,90170,9810].includes(m.id)))console.log('MODULE_V5',JSON.stringify({id:m.id,families:m.families,routes:m.routeHints,imports:m.imports,events:uniq(m.declarations.flatMap(d=>d.events)),signals:uniq(m.declarations.flatMap(d=>d.signals)),jsx:uniq(m.declarations.flatMap(d=>d.jsx))}));
if(errors.length||!modules.length)process.exitCode=1;
