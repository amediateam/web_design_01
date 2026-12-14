import Link from 'next/link';
// TODO: inferred from build. Placement observed, exact controls not recovered.
export function GalleryDock(){return <nav className="gallery-dock" aria-label="Gallery shortcuts"><Link href="/work">Work</Link><Link href="/changelog">Changelog</Link></nav>;}
