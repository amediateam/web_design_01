'use client';
import dynamic from 'next/dynamic';
import {projects} from '@/data/projects.mjs';
import {useProjectDialog} from '@/hooks/useProjectDialog';
const ProjectDialog=dynamic(()=>import('./ProjectDialog'),{ssr:false,loading:()=> <p role="status">Loading project…</p>});
export function ProjectGallery(){const {selected,open,close}=useProjectDialog();return <><div className="projects">{projects.map(project=><button key={project.id} type="button" className="project" onClick={()=>open(project)} aria-haspopup="dialog"><span>{project.title}</span><span aria-hidden="true">↗</span></button>)}</div>{selected&&<ProjectDialog project={selected} onClose={close}/>}</>;}
