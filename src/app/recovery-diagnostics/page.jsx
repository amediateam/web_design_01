import {CanvasDiagnostic} from '@/components/media/CanvasDiagnostic';
import {VideoDiagnostic} from '@/components/media/VideoDiagnostic';
export const metadata={title:'Recovery diagnostics',robots:{index:false,follow:false}};
export default function Diagnostics(){return <main className="shell"><h1>Recovery diagnostics</h1><p>Independent Canvas test, not a recovered production feature.</p><CanvasDiagnostic/>{process.env.RECOVERY_TEST_VIDEO==='1'&&<VideoDiagnostic/>}</main>;}
