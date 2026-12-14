'use client';
import {useMemo,useState} from 'react';
import dynamic from 'next/dynamic';
import {projects} from '@/data/projects.mjs';
import {useProjectDialog} from '@/hooks/useProjectDialog';
import {adjacentProject,searchProjects} from '@/utils/project-navigation.mjs';
import {MediaFrame} from '@/components/media/MediaFrame';
import {approvedMedia} from '@/data/media-manifest.mjs';
import {selectApprovedMedia} from '@/utils/media-contract.mjs';
const ProjectDialog=dynamic(()=>import('./ProjectDialog'),{ssr:false,loading:()=> <p role="status">Loading project…</p>});
// TODO: inferred from build. Search and placeholder media are independent development choices.
export function ProjectGallery(){const [query,setQuery]=useState('');const visible=useMemo(()=>searchProjects(projects,query),[query]);const {selected,open,close,move}=useProjectDialog(visible);return <><div className="gallery-toolbar"><label htmlFor="project-search">Find project</label><input id="project-search" type="search" value={query} onChange={e=>setQuery(e.target.value)}/><span role="status">{visible.length} projects</span></div><div className="projects">{visible.map(project=><button key={project.id} type="button" className="project" onClick={e=>open(project,e.currentTarget)} aria-haspopup="dialog"><MediaFrame item={selectApprovedMedia(approvedMedia,'/work/'+project.slug)[0]} ratio={1.5} caption="Project preview pending"/><span className="project-title"><span>{project.title}</span><span aria-hidden="true">↗</span></span></button>)}</div>{selected&&<ProjectDialog project={selected} onClose={close} onPrevious={()=>move(-1)} onNext={()=>move(1)} hasPrevious={!!adjacentProject(visible,selected.id,-1)} hasNext={!!adjacentProject(visible,selected.id,1)}/>}</>;}
