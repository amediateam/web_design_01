// TODO: inferred from build. Modules 12580/32649 expose navigation callbacks, not exact algorithms.
export function adjacentProject(items,currentId,direction){const i=items.findIndex(p=>p.id===currentId);if(i<0||![-1,1].includes(direction))return null;return items[i+direction]??null;}
export function searchProjects(items,query){const q=query.trim().toLocaleLowerCase('en');return q?items.filter(p=>p.title.toLocaleLowerCase('en').includes(q)):items;}
