'use client';
import {useState} from 'react';
import {filterEntries} from '@/utils/filter.mjs';
// TODO: inferred from build (module 91322: onFilterChange). No invented entries.
export function ChangelogFilter({entries}){const [category,setCategory]=useState('all');const options=['all',...new Set(entries.map(e=>e.category).filter(Boolean))];const filtered=filterEntries(entries,category);return <section><label>Filter <select value={category} onChange={e=>setCategory(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></label>{filtered.length?<ul>{filtered.map(e=><li key={e.id}>{e.title}</li>)}</ul>:<p className="muted" role="status">No recovered changelog entries.</p>}</section>;}
