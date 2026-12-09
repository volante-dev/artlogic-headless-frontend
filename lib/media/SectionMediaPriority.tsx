'use client';
import {createContext,useContext,useEffect,useState,type ReactNode,type RefObject} from 'react';
const DeferredContext=createContext(false);
export function SectionMediaPriority({deferred,children}:{deferred:boolean;children:ReactNode}){
 return <DeferredContext.Provider value={deferred}>{children}</DeferredContext.Provider>;
}
export function useDeferredSectionMedia(){return useContext(DeferredContext);}
/** Do not resolve optional image descriptors until a secondary section approaches. */
export function useNearSectionMedia(node:RefObject<HTMLElement|null>,deferred:boolean){
 const [admitted,setAdmitted]=useState(false);
 useEffect(()=>{
  if(!deferred||admitted)return;
  const element=node.current;
  if(!element)return;
  if(typeof IntersectionObserver==='undefined'){let alive=true;queueMicrotask(()=>{if(alive)setAdmitted(true);});return()=>{alive=false;};}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){setAdmitted(true);observer.disconnect();}
  },{rootMargin:'400px 0px',threshold:0});
  observer.observe(element);return()=>observer.disconnect();
 },[node,deferred,admitted]);
 return !deferred||admitted;
}
