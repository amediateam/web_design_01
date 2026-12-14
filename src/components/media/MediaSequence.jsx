'use client';
import {useState} from 'react';
import {MediaFrame} from './MediaFrame';
import {GestureSurface} from './GestureSurface';
import {stepIndex} from '@/utils/gesture.mjs';
// TODO: inferred from build. Local sequence navigation, not original player.
export function MediaSequence({items=[],slots=1,label='Project media'}){const count=items.length||Math.max(1,Math.min(12,slots));const [index,setIndex]=useState(0);const current=Math.min(index,count-1);const move=d=>setIndex(i=>stepIndex(i,d,count));return <section aria-label={label} className="media-sequence"><GestureSurface onStep={move} label="Media swipe area"><MediaFrame item={items[current]} caption={items.length?'Media unavailable':'Media '+(current+1)+' of '+count+' · pending'}/></GestureSurface>{count>1?<div className="sequence-controls"><button type="button" disabled={current===0} onClick={()=>move(-1)}>Previous media</button><span role="status">{current+1} / {count}</span><button type="button" disabled={current===count-1} onClick={()=>move(1)}>Next media</button></div>:null}</section>;}
