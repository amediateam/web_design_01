// Restricted AST evaluator: no execution of downloaded JavaScript.
const fs=require('node:fs'), path=require('node:path'), acorn=require('acorn');
const root=process.argv[2]||'recovery-output';
const report=JSON.parse(fs.readFileSync(path.join(root,'report.json'),'utf8'));
const routes=new Set(), ids=new Set(), resolvers=[], result=[], failures=[];
function walk(n,f){if(!n||typeof n!=='object')return;if(n.type)f(n);for(const [k,v] of Object.entries(n)){if(k==='start'||k==='end')continue;if(Array.isArray(v))v.forEach(x=>walk(x,f));else if(v&&typeof v==='object')walk(v,f);}}
const prop=n=>n?.name??n?.value;
function ev(n,env){
 if(!n)throw Error('missing expression');
 switch(n.type){
 case 'Literal':return n.value;
 case 'Identifier':if(Object.hasOwn(env,n.name))return env[n.name];if(n.name==='undefined')return undefined;throw Error('unknown identifier');
 case 'ObjectExpression':{const o=Object.create(null);for(const p of n.properties){if(p.type!=='Property'||p.computed)throw Error('unsupported property');o[prop(p.key)]=ev(p.value,env);}return o;}
 case 'MemberExpression':{const o=ev(n.object,env),k=n.computed?ev(n.property,env):prop(n.property);return o?.[k];}
 case 'BinaryExpression':{const a=ev(n.left,env),b=ev(n.right,env);switch(n.operator){case '+':return a+b;case '===':return a===b;case '==':return a==b;case '!==':return a!==b;case '!=':return a!=b;default:throw Error('unsupported operator '+n.operator);}}
 case 'ConditionalExpression':return ev(n.test,env)?ev(n.consequent,env):ev(n.alternate,env);
 case 'LogicalExpression':{const a=ev(n.left,env);return n.operator==='||'?(a||ev(n.right,env)):n.operator==='&&'?(a&&ev(n.right,env)):(a??ev(n.right,env));}
 case 'TemplateLiteral':return n.quasis.map((q,i)=>q.value.cooked+(i<n.expressions.length?String(ev(n.expressions[i],env)):'')).join('');
 case 'BlockStatement':if(n.body.length===1&&n.body[0].type==='ReturnStatement')return ev(n.body[0].argument,env);throw Error('unsupported block');
 default:throw Error('unsupported '+n.type);
 }}
for(const a of report.assets.filter(a=>/\.js$/.test(a.url))){
 try{const ast=acorn.parse(fs.readFileSync(path.join(root,a.file),'utf8'),{ecmaVersion:'latest'});
 walk(ast,n=>{
  if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&prop(n.callee.property)==='e'&&Number.isInteger(n.arguments[0]?.value))ids.add(n.arguments[0].value);
  if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&['u','miniCssF'].includes(prop(n.left.property))&&['ArrowFunctionExpression','FunctionExpression'].includes(n.right.type)){
   const method=prop(n.left.property),fn=n.right;
   resolvers.push({method,fn,source:a.url});
   walk(fn.body,x=>{if(x.type==='Property'&&/^\d+$/.test(String(prop(x.key))))ids.add(Number(prop(x.key)));if(x.type==='BinaryExpression'&&['===','=='].includes(x.operator)){for(const y of [x.left,x.right])if(Number.isInteger(y.value))ids.add(y.value);}});
  }
 });
 }catch(e){failures.push({file:a.url,error:e.message});}
}
for(const r of resolvers)for(const id of [...ids].sort((a,b)=>a-b).slice(0,500)){
 try{const value=ev(r.fn.body,{[r.fn.params[0].name]:id});
 if(typeof value==='string'&&/^(?:static\/)?(?:chunks|css)\/[a-zA-Z0-9_./()%+-]+\.(?:js|css)$/.test(value)&&!value.includes('undefined')&&!value.includes('..'))result.push({id,method:r.method,url:'/_next/'+value,source:r.source});
 }catch(e){if(failures.length<100)failures.push({id,method:r.method,error:e.message});}
}
const refs=[...new Set(result.map(r=>r.url))];
fs.writeFileSync(path.join(root,'runtime-map.json'),JSON.stringify({ids:[...ids],resolvers:resolvers.map(({method,source})=>({method,source})),resolved:result,failures},null,2));
fs.writeFileSync(path.join(root,'runtime-entries.json'),JSON.stringify(refs));
console.log('RUNTIME',JSON.stringify({ids:ids.size,resolvers:resolvers.length,paths:refs.length,failures:failures.length}));
