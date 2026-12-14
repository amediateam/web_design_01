'use client';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
// Observed route sequence; other ordering and history semantics are independent.
export function useProjectRouteKeys(slug,previous,next){
 const router=useRouter();const [readySlug,setReadySlug]=useState(null);
 useEffect(()=>{function handle(e){if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat||e.target instanceof Element&&e.target.closest('input,textarea,select,button,video,audio,[contenteditable]'))return;const path=e.key==='Escape'?'/work':e.key==='ArrowRight'&&next?'/work/'+next:e.key==='ArrowLeft'&&previous?'/work/'+previous:null;if(path){e.preventDefault();router.replace(path);}}
 window.addEventListener('keydown',handle);setReadySlug(slug);return()=>window.removeEventListener('keydown',handle);},[router,slug,previous,next]);return readySlug===slug;
}
