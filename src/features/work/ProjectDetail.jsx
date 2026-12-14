import Link from 'next/link';
import {getPageProfile,projectTemplate} from '@/data/page-profiles.mjs';
import {approvedMedia} from '@/data/media-manifest.mjs';
import {selectApprovedMedia} from '@/utils/media-contract.mjs';
import {MediaSequence} from '@/components/media/MediaSequence';
import {projects} from '@/data/projects.mjs';
import {adjacentProject} from '@/utils/project-navigation.mjs';
import {ProjectRouteKeys} from './ProjectRouteKeys';
// Route-level keyboard behavior is observed for one sequence; exact original media and layout remain unknown.
export function ProjectDetail({project}){const path='/work/'+project.slug,profile=getPageProfile(path),kind=projectTemplate(profile),items=selectApprovedMedia(approvedMedia,path),previous=adjacentProject(projects,project.id,-1),next=adjacentProject(projects,project.id,1);const slots=kind==='case-study'?profile.counts.figure:1;return <div className="project-detail" data-template={kind}><ProjectRouteKeys slug={project.slug} previous={previous?.slug} next={next?.slug}/><div className="project-detail-top"><Link href="/work" className="back-link">← Work</Link><p className="muted">Development preview · source content pending</p></div><div className="project-stage"><MediaSequence key={project.slug} items={items} slots={slots} label="Project media"/></div><div className="project-detail-copy"><div className="detail-header"><h1>{project.title}</h1></div>{kind!=='media-only'?<article className="detail-body"><p className="muted">Project description has not been recovered.</p>{kind==='case-study'?<section className="case-study-notice"><h2>Case study</h2><p>Original captions and supporting material are pending recovery.</p></section>:null}</article>:null}<nav aria-label="Other projects" className="detail-links">{previous?<Link href={'/work/'+previous.slug}>← {previous.title}</Link>:<span/>}{next?<Link href={'/work/'+next.slug}>{next.title} →</Link>:null}</nav></div></div>;}
