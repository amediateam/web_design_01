'use client';
import {useState} from 'react';
import {MediaFrame} from './MediaFrame';
// Synthetic ffmpeg test pattern generated only by V6 CI. Not original media.
export function VideoDiagnostic(){const [show,setShow]=useState(true);return <section><h2>Local video test</h2><button type="button" onClick={()=>setShow(v=>!v)}>{show?'Remove test video':'Restore test video'}</button>{show&&<MediaFrame item={{kind:'video',src:'/media/recovery-test.webm',rightsEvidence:'Self-generated FFmpeg testsrc2, no third-party media',alt:'Synthetic silent test video',ratio:16/9}}/>}</section>;}
