'use client';
import {usePathname} from 'next/navigation';
import {SiteNav} from './SiteNav';
import {GalleryDock} from './GalleryDock';
// Geometry measured at 390 and 1440 px; breakpoint inferred.
export function PortfolioShell({children}){const path=usePathname();const gallery=path==='/'||path==='/work';const status=path==='/status';const projectDetail=path.startsWith('/work/');return <div className={'site-shell '+(gallery?'gallery-shell':status?'status-shell':projectDetail?'project-detail-shell':'article-shell')}><header className="site-header"><div className="site-header-inner"><SiteNav/></div></header><main id="main" className={gallery?'gallery-main':'article-main'}>{gallery?<div className="gallery-scroll">{children}</div>:<div className="article-content">{children}</div>}{gallery&&<GalleryDock/>}</main>{!gallery&&<footer className="site-footer">Development preview · content pending recovery</footer>}</div>;}
