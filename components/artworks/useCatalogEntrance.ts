"use client";
import {useRef,type RefObject} from "react";
import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";
gsap.registerPlugin(useGSAP);

/** Load the next screenfuls early; animate each card only once its photo can paint. */
export function useCatalogEntrance(root:RefObject<HTMLElement|null>){
 const seen=useRef(new WeakSet<HTMLElement>());
 useGSAP(()=>{
  const list=root.current;if(!list||typeof IntersectionObserver==="undefined")return;
  const media=gsap.matchMedia();
  media.add({desktop:"(min-width: 768px)",motion:"(prefers-reduced-motion: no-preference)",reduce:"(prefers-reduced-motion: reduce)"},context=>{
   let alive=true;
   const ranks=new Map<HTMLElement,number>(),tracked=new WeakSet<HTMLElement>(),warmed=new WeakSet<HTMLElement>(),visible=new WeakSet<HTMLElement>(),pending=new WeakSet<HTMLElement>();
   const decoding=new WeakMap<HTMLImageElement,{source:string;promise:Promise<void>}>();
   const desktop=Boolean(context.conditions?.desktop),motion=!context.conditions?.reduce;
   const images=(card:HTMLElement)=>[...card.querySelectorAll<HTMLImageElement>('[data-artwork-primary] img')];
   const decode=(image:HTMLImageElement)=>{
    const source=image.currentSrc||image.src,existing=decoding.get(image);if(existing?.source===source)return existing.promise;
    const promise=image.decode().catch(()=>{});decoding.set(image,{source,promise});return promise;
   };
   const warm=(card:HTMLElement)=>{
    warmed.add(card);
    for(const image of images(card)){
     if(image.loading!=='eager'){image.fetchPriority='low';image.loading='eager';}
     if(image.complete&&image.naturalWidth>0)void decode(image);
    }
   };
   const finish=(card:HTMLElement,animate=true)=>{
    if(!alive)return;
    if(seen.current.has(card))return;seen.current.add(card);observer.unobserve(card);
    context.add(()=>{if(animate)gsap.to(card,{opacity:1,x:0,y:0,...(!desktop?{scale:1}:{}),duration:desktop?0.55:0.65,delay:desktop?(ranks.get(card)??0)*.12:0,ease:desktop?"power3.out":"power2.out",clearProps:"opacity,transform"});else gsap.set(card,{clearProps:"opacity,transform"});});
   };
   const reveal=(card:HTMLElement)=>{
    if(!alive||seen.current.has(card)||pending.has(card))return;
    const photos=images(card);
    if(!photos.length){finish(card);return;}
    if(photos.some(image=>!image.complete||!image.naturalWidth)){for(const image of photos)image.fetchPriority='high';return;}
    pending.add(card);
    void Promise.all(photos.map(decode)).then(()=>{
     pending.delete(card);
     if(alive&&list.contains(card)&&photos.every(image=>card.contains(image)&&image.complete&&image.naturalWidth>0))finish(card);
    });
   };
   const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const card=entry.target as HTMLElement;visible.add(card);warm(card);reveal(card);}},{rootMargin:"0px 0px -24px 0px",threshold:0});
   const preload=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){const card=entry.target as HTMLElement;warm(card);preload.unobserve(card);}},{rootMargin:"1600px 0px",threshold:0});
   const scan=()=>context.add(()=>{
    const cards=[...list.querySelectorAll<HTMLElement>("[data-artwork-card]")],rows=new Map<number,HTMLElement[]>();
    // Read geometry before writing transforms; offsetTop preserves actual grid rows.
    for(const card of cards){const top=card.offsetTop;rows.set(top,[...rows.get(top)??[],card]);}
    for(const row of rows.values())row.sort((a,b)=>a.offsetLeft-b.offsetLeft).forEach((card,index)=>ranks.set(card,index));
    for(const card of cards){
     if(warmed.has(card))warm(card);
     if(visible.has(card))reveal(card);
     if(tracked.has(card))continue;tracked.add(card);preload.observe(card);
     if(!motion){seen.current.add(card);continue;}
     if(seen.current.has(card))continue;if(card.getBoundingClientRect().bottom<0){seen.current.add(card);continue;}
     gsap.set(card,{opacity:0,y:desktop?24:28,...(!desktop?{scale:0.97}:{})});observer.observe(card);
    }
   });
   let width=list.clientWidth;const resize=new ResizeObserver(()=>{const next=list.clientWidth;if(next!==width){width=next;scan();}});resize.observe(list);
   scan();const additions=new MutationObserver(scan);additions.observe(list,{childList:true,subtree:true});
   const focus=(event:FocusEvent)=>{const card=(event.target as Element)?.closest<HTMLElement>("[data-artwork-card]");if(card){gsap.killTweensOf(card);finish(card,false);gsap.set(card,{clearProps:"opacity,transform"});}};
   const loaded=(event:Event)=>{const image=event.target;if(!(image instanceof HTMLImageElement)||!image.closest('[data-artwork-primary]'))return;void decode(image);const card=image.closest<HTMLElement>('[data-artwork-card]');if(card&&visible.has(card))reveal(card);};
   list.addEventListener("focusin",focus);list.addEventListener('load',loaded,true);
   return()=>{alive=false;observer.disconnect();preload.disconnect();additions.disconnect();resize.disconnect();list.removeEventListener("focusin",focus);list.removeEventListener('load',loaded,true);};
  });
  return()=>media.revert();
 },{scope:root});
}
