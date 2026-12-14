'use client';
import {useEffect} from 'react';
import {useRouter} from 'next/navigation';
// Observed: /work/readaloud → ArrowRight → /work/sparknest → Escape → /work.
// Other project order and replace semantics remain independent implementation decisions.
export function useProjectRouteKeys(previous,next){const router=useRouter();useEffect(()=>{function handle(e){if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.target instanceof Element&&e.target.closest('input,textarea,select,button,video,audio,[contenteditable]'))return;const path=e.key==='Escape'?'/work':e.key==='ArrowRight'&&next?'/work/'+next:e.key==='ArrowLeft'&&previous?'/work/'+previous:null;if(path){e.preventDefault();router.replace(path);}}window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle);},[router,previous,next]);}
