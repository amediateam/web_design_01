'use client';
import {useCallback,useState} from 'react';
// TODO: inferred from build (module 32649: onOpenChange, onCloseProject, onKeyDown).
export function useProjectDialog(){const [selected,setSelected]=useState(null);const open=useCallback(p=>setSelected(p),[]);const close=useCallback(()=>setSelected(null),[]);return {selected,open,close};}
