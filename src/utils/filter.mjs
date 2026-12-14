export function filterEntries(entries,category){return category==='all'?entries:entries.filter(item=>item.category===category);}
