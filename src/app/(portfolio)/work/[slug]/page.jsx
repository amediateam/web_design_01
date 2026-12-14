import {notFound} from 'next/navigation';import {projects} from '@/data/projects.mjs';import {DetailPlaceholder} from '@/components/layout/DetailPlaceholder';
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);return {title:p?p.title+' · Development preview':'Not found'};}
export default async function ProjectDetail({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <DetailPlaceholder title={p.title} parent="/work" kind="Project"/>;}
