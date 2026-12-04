'use client';

import {useRef,type RefObject} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
import {useEditorialReducedMotion} from '../../lib/editorial/preferences';
import {mediaPreparationBudgetMs} from '../../lib/editorial/immersive/motion-catalog';

gsap.registerPlugin(useGSAP);

/** Prepare the actual responsive images before starting a classic scroll entrance.
 * Never conceal an already visible block (including hydration and scroll restoration).
 */
export function useClassicEditorialEntrance(
 host:RefObject<HTMLElement|null>,id:string,classic:boolean,appearance:string,layout:string,
 createTimeline:(element:HTMLElement)=>gsap.core.Timeline,
){
 const entered=useRef<string|null>(null),reduced=useEditorialReducedMotion();
 useGSAP((context,contextSafe)=>{
  const element=host.current;
  if(!element||!classic||reduced||!contextSafe||entered.current===id||typeof IntersectionObserver==='undefined')return;
  // A block that could already have painted must not disappear to replay its entrance.
  if(element.getBoundingClientRect().top<window.innerHeight){entered.current=id;return;}
  let disposed=false,settled=false,timer:ReturnType<typeof setTimeout>|undefined,timeline:gsap.core.Timeline|undefined;
  let preparation:Promise<boolean>|undefined;
  const warm=()=>{
   if(preparation)return preparation;
   const photos=Array.from(element.querySelectorAll<HTMLImageElement>('img')).filter(image=>!image.closest('[data-editorial-slide-phase=warming]'));
   preparation=Promise.all(photos.map(async image=>{
    if(image.loading==='lazy'){image.fetchPriority='low';image.loading='eager';}
    try{await image.decode();return image.complete&&image.naturalWidth>0&&element.contains(image);}catch{return false;}
   })).then(results=>results.every(Boolean));
   return preparation;
  };
  const finish=contextSafe((animate:boolean)=>{
   if(disposed||settled||host.current!==element)return;
   settled=true;entered.current=id;clearTimeout(timer);visible.disconnect();preload.disconnect();
   try{
    // Both writes happen in one task: there is no paint between unmasking and the first timeline frame.
    gsap.set(element,{opacity:1});
    if(animate){timeline=createTimeline(element);timeline.progress(0).play();}
   }catch{context.revert();}
  });
  const start=()=>{
   if(disposed||settled||timer!==undefined)return;
   // On a slow or failed connection, reveal the content without replaying a late entrance.
   timer=setTimeout(()=>finish(false),mediaPreparationBudgetMs);
   void warm().then(ready=>finish(ready));
  };
  const visible=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting))start();},{threshold:0});
  const preload=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){preload.disconnect();void warm();}
  },{rootMargin:'1000px 0px',threshold:0});
  const focus=contextSafe(()=>{if(!settled)finish(false);else timeline?.progress(1);});
  // Establish the hidden state while the block is still outside the viewport, never at intersection.
  gsap.set(element,{opacity:0});
  element.addEventListener('focusin',focus);visible.observe(element);preload.observe(element);
  return()=>{disposed=true;clearTimeout(timer);visible.disconnect();preload.disconnect();element.removeEventListener('focusin',focus);};
 },{scope:host,dependencies:[id,classic,appearance,layout,reduced],revertOnUpdate:true});
}
