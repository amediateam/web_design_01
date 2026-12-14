'use client';
import {useState} from 'react';
import {MediaFrame} from './MediaFrame';
// TODO: inferred from build. Local sequence navigation, not the original player.
export function MediaSequence({items=[],slots=1,label='Project media'}){const count=items.length||Math.max(1,Math.min(12,slots));const [index,setIndex]=useState(0);const current=Math.min(index,count-1);return <section aria-label={label} className="media-sequence"><MediaFrame item={items[current]} caption={items.length?'Media unavailable':'Media '+(current+1)+' of '+count+' · pending'}/>{count>1?<div className="sequence-controls"><button type="button" disabled={current===0} onClick={()=>setIndex(current-1)}>Previous media</button><span role="status">{current+1} / {count}</span><button type="button" disabled={current===count-1} onClick={()=>setIndex(current+1)}>Next media</button></div>:null}</section>;}
