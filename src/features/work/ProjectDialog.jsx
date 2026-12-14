'use client';
import {useEffect,useRef} from 'react';
import Link from 'next/link';
import {MediaFrame} from '@/components/media/MediaFrame';
import {approvedMedia} from '@/data/media-manifest.mjs';
import {selectApprovedMedia} from '@/utils/media-contract.mjs';
// TODO: inferred from build: navigation events observed; native dialog and keys independently implemented.
export default function ProjectDialog({project,onClose,onPrevious,onNext,hasPrevious,hasNext}){const ref=useRef(null);useEffect(()=>{const el=ref.current;if(!el.open)el.showModal();return()=>{if(el.open)el.close();};},[]);return <dialog ref={ref} aria-labelledby="project-title" onCancel={e=>{e.preventDefault();onClose();}} onKeyDown={e=>{if(e.key==='ArrowLeft'&&hasPrevious){e.preventDefault();onPrevious();}if(e.key==='ArrowRight'&&hasNext){e.preventDefault();onNext();}}}><div className="dialog-head"><h2 id="project-title">{project.title}</h2><button type="button" onClick={onClose} autoFocus>Close</button></div><MediaFrame item={selectApprovedMedia(approvedMedia,'/work/'+project.slug)[0]}/><p className="muted">Case study content is not recovered.</p><Link href={'/work/'+project.slug}>Open project page</Link><div className="dialog-controls"><button type="button" disabled={!hasPrevious} onClick={onPrevious}>Previous</button><button type="button" disabled={!hasNext} onClick={onNext}>Next</button></div></dialog>;}
