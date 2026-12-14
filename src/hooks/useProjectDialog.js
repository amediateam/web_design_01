'use client';
import {useCallback,useRef,useState} from 'react';
import {adjacentProject} from '@/utils/project-navigation.mjs';
// TODO: inferred from build; independent state implementation.
export function useProjectDialog(items){const [selected,setSelected]=useState(null);const trigger=useRef(null);const open=useCallback((p,element)=>{trigger.current=element;setSelected(p)},[]);const close=useCallback(()=>{setSelected(null);requestAnimationFrame(()=>trigger.current?.focus())},[]);const move=useCallback(direction=>setSelected(p=>adjacentProject(items,p?.id,direction)??p),[items]);return {selected,open,close,move};}
