'use client';
import {useRef,useState} from 'react';
import {swipeDirection} from '@/utils/gesture.mjs';
// Independent pointer state machine. Only a dedicated noninteractive gesture surface owns capture.
export function useHorizontalSwipe(onStep){
 const active=useRef(null);const [dragging,setDragging]=useState(false);
 function reset(){active.current=null;setDragging(false);}
 return {dragging,handlers:{
 onPointerDown(e){if(!e.isPrimary||e.button!==0||e.target.closest('button,a,input,select,textarea,video,audio,[contenteditable]'))return;active.current={id:e.pointerId,x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);setDragging(true);},
 onPointerUp(e){const start=active.current;if(!start||start.id!==e.pointerId)return;const direction=swipeDirection(start,{x:e.clientX,y:e.clientY});reset();if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);if(direction)onStep(direction);},
 onPointerCancel(e){if(active.current?.id===e.pointerId)reset();},
 onLostPointerCapture(e){if(active.current?.id===e.pointerId)reset();}
 }};
}
