import {notFound} from 'next/navigation';
import {projects} from '@/data/projects.mjs';
import {ProjectDetail} from '@/features/work/ProjectDetail';
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);return {title:p?p.title+' · Development preview':'Not found'};}
export default async function Page({params}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <ProjectDetail project={p}/>;}
