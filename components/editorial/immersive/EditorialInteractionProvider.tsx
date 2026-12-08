'use client';
import{createContext,useContext,useEffect,useLayoutEffect,useState,useSyncExternalStore,useRef,useCallback,type ReactNode}from'react';
import{EditorialSuspensions}from"../../../lib/editorial/immersive/suspension";
const defaultStore=new EditorialSuspensions(),Context=createContext({enabled:true,store:defaultStore});
export function EditorialInteractionProvider({enabled=true,children}:{enabled?:boolean;children:ReactNode}){const[store]=useState(()=>new EditorialSuspensions());useEffect(()=>{let fullscreen:(()=>void)|undefined,hidden:(()=>void)|undefined;const full=()=>{fullscreen?.();fullscreen=document.fullscreenElement?store.acquire('fullscreen'):undefined;};const visibility=()=>{hidden?.();hidden=document.hidden?store.acquire('hidden'):undefined;};const begin=()=>{fullscreen?.();fullscreen=store.acquire('fullscreen');};const end=()=>{fullscreen?.();fullscreen=undefined;};document.addEventListener('fullscreenchange',full);document.addEventListener('visibilitychange',visibility);document.addEventListener('webkitbeginfullscreen',begin,true);document.addEventListener('webkitendfullscreen',end,true);full();visibility();return()=>{document.removeEventListener('fullscreenchange',full);document.removeEventListener('visibilitychange',visibility);document.removeEventListener('webkitbeginfullscreen',begin,true);document.removeEventListener('webkitendfullscreen',end,true);fullscreen?.();hidden?.();};},[store]);return <Context value={{enabled,store}}>{children}</Context>;}
export function useEditorialRuntime(){return useContext(Context);}
export function useEditorialSuspended(){const{store}=useEditorialRuntime();return useSyncExternalStore(store.subscribe,store.snapshot,()=>0)>0;}
export function useEditorialSurface(open:boolean,owner:'surface'|'header-menu'='surface',getOriginY?:()=>number|undefined){
 const{store}=useEditorialRuntime();
 useLayoutEffect(()=>{
  if(!open)return;
  const trigger=document.activeElement instanceof HTMLElement?document.activeElement:null,release=store.acquire(owner,getOriginY?.());
  return()=>{
   release();const epoch=store.focusEpoch(),previous=document.activeElement;
   requestAnimationFrame(()=>{
    const active=document.activeElement;
    if(trigger?.isConnected&&!trigger.closest('[inert],[aria-hidden="true"]')&&store.canRestoreFocus(epoch)&&(active===trigger||active===previous||active===document.body||!active?.isConnected))trigger.focus({preventScroll:true});
   });
  };
 },[open,owner,store,getOriginY]);
}
/** Header-only lease lives until the actual visual exit, without changing reader suspension or focus policy. */
export function useHeaderSurfaceLifetime(open:boolean){
 const{store}=useEditorialRuntime(),lease=useRef<(()=>void)|null>(null),opened=useRef(open);
 useLayoutEffect(()=>{opened.current=open;if(open&&!lease.current)lease.current=store.acquire('header-only');},[open,store]);
 useLayoutEffect(()=>()=>{lease.current?.();lease.current=null;},[store]);
 return useCallback(()=>{
  if(opened.current)return false;
  lease.current?.();lease.current=null;
  return store.canRestoreFocus(store.focusEpoch());
 },[store]);
}

export function useEditorialFullscreen(){const{store}=useEditorialRuntime();return useSyncExternalStore(store.subscribe,store.foregroundFullscreen,()=>false);}
