import {workSlugs,labelFromSlug} from './observed-routes.mjs';
const prior=[['readaloud','ReadAloud'],['sparknest','Sparknest'],['nectar','Nectar'],['claire-ai','Claire AI'],['cura','Cura'],['clarty','Clarty'],['sobrus-patient','Sobrus Patient']];
// TODO: inferred from build. Other labels from hrefs; order not recovered.
const remaining=workSlugs.filter(s=>!prior.some(([slug])=>slug===s)).map(s=>[s,labelFromSlug(s)]);
export const projects=Object.freeze([...prior,...remaining].map(([slug,title],index)=>({id:String(index+1),slug,title})));
