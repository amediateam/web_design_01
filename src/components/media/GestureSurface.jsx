'use client';
import {useHorizontalSwipe} from '@/hooks/useHorizontalSwipe';
export function GestureSurface({children,onStep,label='Swipe area'}){const {dragging,handlers}=useHorizontalSwipe(onStep);return <div className="gesture-surface" aria-label={label} data-dragging={dragging?'true':'false'} {...handlers}>{children}</div>;}
