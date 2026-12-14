const fs = require('node:fs');
const path = require('node:path');
const acorn = require('acorn');
const root = process.argv[2] || 'recovery-output';
const report = JSON.parse(fs.readFileSync(path.join(root,'report.json'),'utf8'));
const output = [];
const uniq = values => [...new Set(values)].sort();
function walk(node, fn) {
  if (!node || typeof node !== 'object') return;
  if (typeof node.type === 'string') fn(node);
  for (const [k,v] of Object.entries(node)) {
    if (k==='start'||k==='end'||k==='loc') continue;
    if (Array.isArray(v)) for (const c of v) walk(c,fn);
    else if (v && typeof v==='object') walk(v,fn);
  }
}
function key(n) {return n?.name ?? n?.value ?? null;}
for(const asset of report.assets) {
  if (!asset.url.split('?')[0].endsWith('.js')) continue;
  const row = {url:asset.url,bytes:asset.bytes,modules:[],parse_error:null};
  try {
    const src=fs.readFileSync(path.join(root,asset.file),'utf8');
    const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script',allowHashBang:true});
    walk(ast,n=>{
      if(n.type!=='CallExpression'||n.callee.type!=='MemberExpression'||key(n.callee.property)!=='push') return;
      const arg=n.arguments[0];
      if(arg?.type!=='ArrayExpression'||arg.elements[0]?.type!=='ArrayExpression'||arg.elements[1]?.type!=='ObjectExpression') return;
      for(const p of arg.elements[1].properties) {
        const f=p.value;
        if(!f||!['ArrowFunctionExpression','FunctionExpression'].includes(f.type))continue;
        const id=key(p.key);
        const req=f.params[2]?.name;
        const imports=[], lazy=[], hooks=[], jsx=[], exports=[], events=[], routes=[];
        walk(f.body,x=>{
          if(x.type==='CallExpression'){
            if(req&&x.callee.type==='Identifier'&&x.callee.name===req&&typeof x.arguments[0]?.value==='number') imports.push(x.arguments[0].value);
            const callee=x.callee.type==='SequenceExpression'?x.callee.expressions.at(-1):x.callee;
            if(callee.type==='MemberExpression'){
              const method=key(callee.property);
              if(req&&callee.object.name===req){
                if(method==='e'&&typeof x.arguments[0]?.value==='number')lazy.push(x.arguments[0].value);
                if(method==='d'&&x.arguments[1]?.type==='ObjectExpression')for(const q of x.arguments[1].properties)exports.push(String(key(q.key)));
              }
              if(typeof method==='string'&&/^use[A-Z]/.test(method))hooks.push(method);
              if(['jsx','jsxs','createElement'].includes(method)&&typeof x.arguments[0]?.value==='string')jsx.push(x.arguments[0].value);
            }
          }
          if(x.type==='Property'&&/^on[A-Z]/.test(String(key(x.key))))events.push(String(key(x.key)));
          if(x.type==='Literal'&&typeof x.value==='string'&&/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(x.value)&&x.value.length<100)routes.push(x.value);
        });
        row.modules.push({id,bytes:f.end-f.start,imports:uniq(imports),lazy:uniq(lazy),hooks:uniq(hooks),jsx:uniq(jsx),exports:uniq(exports),events:uniq(events),route_candidates:uniq(routes)});
      }
    });
  }catch(e){row.parse_error=e.message;}
  output.push(row);
}
fs.writeFileSync(path.join(root,'module-map.json'),JSON.stringify(output,null,2));
console.log('CHUNKS',output.length,'MODULES',output.reduce((n,x)=>n+x.modules.length,0));
for(const x of output){
  console.log('CHUNK',x.url.split('/').pop(), 'modules', x.modules.length,'parse_error',x.parse_error);
  for(const m of x.modules.filter(m=>m.hooks.length||m.jsx.length||m.route_candidates.length||m.lazy.length).sort((a,b)=>b.bytes-a.bytes).slice(0,12)){
    console.log(JSON.stringify({id:m.id,bytes:m.bytes,imports:m.imports.slice(0,25),lazy:m.lazy,hooks:m.hooks,jsx:m.jsx.slice(0,20),events:m.events.slice(0,20),route_candidates:m.route_candidates.slice(0,12)}));
  }
}
