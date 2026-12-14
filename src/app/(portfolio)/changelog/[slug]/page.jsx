import {notFound} from 'next/navigation';import {entries} from '@/data/changelog.mjs';import {DetailPlaceholder} from '@/components/layout/DetailPlaceholder';
export const dynamicParams=false;
export function generateStaticParams(){return entries.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const p=entries.find(p=>p.slug===slug);return {title:p?p.title+' · Development preview':'Not found'};}
export default async function ChangelogDetail({params}){const {slug}=await params;const p=entries.find(p=>p.slug===slug);if(!p)notFound();return <DetailPlaceholder title={p.title} parent="/changelog" kind="Changelog"/>;}
