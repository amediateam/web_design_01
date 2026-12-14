import {ProjectGallery} from '@/features/work/ProjectGallery';
// Home and work share observed gallery structure (14 list entries, no SSR h1).
export default function Home(){return <><h1 className="visually-hidden">Portfolio development preview</h1><p className="gallery-note">Selected work · development preview</p><ProjectGallery/></>;}
