'use client';
import {useMemo,useState} from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {projects} from '@/data/projects.mjs';
import {useProjectDialog} from '@/hooks/useProjectDialog';
import {adjacentProject,searchProjects} from '@/utils/project-navigation.mjs';
import {MediaThumbnail} from '@/components/media/MediaThumbnail';
import {approvedMedia} from '@/data/media-manifest.mjs';
import {selectApprovedMedia} from '@/utils/media-contract.mjs';
const ProjectDialog=dynamic(()=>import('./ProjectDialog'),{ssr:false,loading:()=> <p role="status">Loading project…</p>});
// TODO: inferred from build. Search and placeholder media are independent development choices.
export function ProjectGallery(){const [query,setQuery]=useState('');const visible=useMemo(()=>searchProjects(projects,query),[query]);const {selected,open,close,move}=useProjectDialog(visible);return <><div className="gallery-toolbar"><label htmlFor="project-search">Find project</label><input id="project-search" type="search" value={query} onChange={e=>setQuery(e.target.value)}/><span role="status">{visible.length} projects</span></div><div className="projects">{visible.map(project=><article key={project.id} className="project"><Link className="project-route-link" href={'/work/'+project.slug} aria-label={project.title}><MediaThumbnail item={selectApprovedMedia(approvedMedia,'/work/'+project.slug)[0]} ratio={1.5}/><span className="project-title"><span>{project.title}</span><span aria-hidden="true">↗</span></span></Link><button type="button" className="project-preview" aria-label={'Preview '+project.title} aria-haspopup="dialog" onClick={e=>open(project,e.currentTarget)}>Preview</button></article>)}</div>{selected&&<ProjectDialog project={selected} onClose={close} onPrevious={()=>move(-1)} onNext={()=>move(1)} hasPrevious={!!adjacentProject(visible,selected.id,-1)} hasNext={!!adjacentProject(visible,selected.id,1)}/>}</>;}
