import Link from 'next/link';
import {getPageProfile,projectTemplate} from '@/data/page-profiles.mjs';
import {approvedMedia} from '@/data/media-manifest.mjs';
import {selectApprovedMedia} from '@/utils/media-contract.mjs';
import {MediaSequence} from '@/components/media/MediaSequence';
import {projects} from '@/data/projects.mjs';
import {adjacentProject} from '@/utils/project-navigation.mjs';
// TODO: inferred from build. Template based on observed article/figure structure, not original content.
export function ProjectDetail({project}){const path='/work/'+project.slug,profile=getPageProfile(path),kind=projectTemplate(profile),items=selectApprovedMedia(approvedMedia,path),previous=adjacentProject(projects,project.id,-1),next=adjacentProject(projects,project.id,1);const slots=kind==='case-study'?profile.counts.figure:1;return <div className="project-detail" data-template={kind}><Link href="/work" className="back-link">← Work</Link><div className="detail-header"><h1>{project.title}</h1><p className="muted">Development preview · source content pending</p></div>{kind==='media-only'?<MediaSequence items={items} label="Project media"/>:<article className="detail-body"><p className="muted">Project description has not been recovered.</p><MediaSequence items={items} slots={slots}/>{kind==='case-study'?<section className="case-study-notice"><h2>Case study</h2><p>Original captions and supporting material are pending recovery.</p></section>:null}</article>}<nav aria-label="Other projects" className="detail-links">{previous?<Link href={'/work/'+previous.slug}>← {previous.title}</Link>:<span/>}{next?<Link href={'/work/'+next.slug}>{next.title} →</Link>:null}</nav></div>;}
