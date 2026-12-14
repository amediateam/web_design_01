import Link from 'next/link';
import {entries} from '@/data/changelog.mjs';
// TODO: inferred from build. Observed article, time element and five links.
// Original dates and relationships unavailable; do not fabricate a date or copy article prose.
export function ChangelogDetail({entry}){const other=entries.filter(e=>e.id!==entry.id).slice(0,5);return <div className="changelog-detail" data-template="changelog-article"><Link href="/changelog" className="back-link">← Changelog</Link><article className="detail-body"><header className="detail-header"><h1>{entry.title}</h1><p className="muted">Publication date not recovered</p></header><p>Article content is pending recovery.</p></article><aside className="related-entries"><h2>Other entries</h2><ul>{other.map(e=><li key={e.id}><Link href={'/changelog/'+e.slug}>{e.title}</Link></li>)}</ul><p className="muted">Local navigation; original recommendations not recovered.</p></aside></div>;}
