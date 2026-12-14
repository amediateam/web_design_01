'use client';
import {useProjectRouteKeys} from '@/hooks/useProjectRouteKeys';
export function ProjectRouteKeys({slug,previous,next}){const ready=useProjectRouteKeys(slug,previous,next);return <span hidden data-route-keys-ready={ready?slug:''}/>;}
