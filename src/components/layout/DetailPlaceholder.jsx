import Link from 'next/link';
import {MediaPlaceholder} from '@/components/media/MediaPlaceholder';
// Independent route shell only. Original text and artwork not reproduced.
export function DetailPlaceholder({title,parent,kind}){return <article className="detail-shell"><Link href={parent}>← Back</Link><h1>{title}</h1><p className="muted">{kind} · observed route</p><MediaPlaceholder/><p>Original content is not recovered. This route exists for development and testing.</p></article>;}
