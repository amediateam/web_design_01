import {notFound} from 'next/navigation';
import {entries} from '@/data/changelog.mjs';
import {ChangelogDetail} from '@/features/changelog/ChangelogDetail';
export const dynamicParams=false;
export function generateStaticParams(){return entries.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const p=entries.find(p=>p.slug===slug);return {title:p?p.title+' · Development preview':'Not found'};}
export default async function Page({params}){const {slug}=await params;const p=entries.find(p=>p.slug===slug);if(!p)notFound();return <ChangelogDetail entry={p}/>;}
