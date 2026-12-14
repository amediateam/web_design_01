import Link from 'next/link';
import {ProjectGallery} from '@/features/work/ProjectGallery';
// TODO: inferred from build. Home content and original layout not recovered.
export default function Home(){return <><section className="intro"><p className="eyebrow">Portfolio · recovery preview</p><h1>Design, products and experiments.</h1><p className="muted">This development scaffold reproduces observed route concepts without claiming the original design or source.</p><Link href="/work">Browse work →</Link></section><section><h2>Selected work</h2><ProjectGallery/></section></>;}
