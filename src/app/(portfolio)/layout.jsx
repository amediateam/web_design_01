import {SiteNav} from '@/components/layout/SiteNav';
export default function PortfolioLayout({children}){return <div className="shell"><header><SiteNav/></header><main id="main">{children}</main><footer>Development preview · inferred implementation</footer></div>;}
