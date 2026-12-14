'use client';
import {useEffect,useRef,useState} from 'react';
import {isApprovedMedia} from '@/utils/media-contract.mjs';
// TODO: inferred from build. Native controls, no autoplay, lifecycle cleanup.
export function LocalVideo({item}){const ref=useRef(null);const [failed,setFailed]=useState(false);
 useEffect(()=>{const el=ref.current;if(!el)return;const pause=()=>{if(document.hidden)el.pause();};document.addEventListener('visibilitychange',pause);return()=>{document.removeEventListener('visibilitychange',pause);el.pause();};},[item?.src]);
 if(!isApprovedMedia(item)||item.kind!=='video')return null;
 return <>{failed?<p role="status">Video unavailable</p>:null}<video ref={ref} src={item.src} controls playsInline preload="metadata" aria-label={item.alt} onError={()=>setFailed(true)}/></>;
}
