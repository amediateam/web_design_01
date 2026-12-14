'use client';
import {useEffect,useRef} from 'react';
// TODO: inferred from build. Native dialog is a minimal accessible replacement, not recovered code.
export default function ProjectDialog({project,onClose}){const ref=useRef(null);useEffect(()=>{const el=ref.current;if(!el.open)el.showModal();return()=>{if(el.open)el.close();};},[]);return <dialog ref={ref} aria-labelledby="project-title" onCancel={e=>{e.preventDefault();onClose();}}><div className="dialog-head"><h2 id="project-title">{project.title}</h2><button type="button" onClick={onClose} autoFocus>Close</button></div><p className="muted">Case study content is not recovered.</p></dialog>;}
