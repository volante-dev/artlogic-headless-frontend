"use client";
import {useLayoutEffect,useRef,type RefObject} from "react";
import {decodeWarmedInstagramImage,warmInstagramImage} from "./image-warming";

/** Reveal the first decoded window once per visit, without touching the ring's item transforms. */
export function useInstagramEntrance(viewport:RefObject<HTMLDivElement|null>,enabled:boolean,ready:boolean,manual:boolean,onComplete:(complete:boolean)=>void,deferred=false){
 const readyRef=useRef(ready),tryStart=useRef<()=>void>(()=>{});
 useLayoutEffect(()=>{readyRef.current=ready;tryStart.current();},[ready]);
 useLayoutEffect(()=>{
  const root=viewport.current;if(!enabled||!root)return;
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const track=root.querySelector<HTMLElement>("[data-instagram-track]");if(!track)return;
  if(manual||media.matches||typeof IntersectionObserver==="undefined"||track.getBoundingClientRect().bottom<=0){
   root.setAttribute("data-instagram-entrance","complete");onComplete(true);return;
  }
  let alive=true,arrived=false,starting=false,finished=false,timer:ReturnType<typeof setTimeout>|undefined;
  let animation:typeof import("gsap").gsap|undefined,timeline:ReturnType<typeof import("gsap").gsap.timeline>|undefined,targets:HTMLElement[]=[];
  root.setAttribute("data-instagram-entrance","pending");onComplete(false);
  const clear=()=>{timeline?.kill();if(targets.length)animation?.set(targets,{clearProps:"opacity,transform"});clearTimeout(timer);};
  const finish=()=>{
   if(!alive||finished)return;
   finished=true;clear();root.setAttribute("data-instagram-entrance","complete");onComplete(true);
  };
  const visibleLinks=()=>{
   const bounds=track.getBoundingClientRect();
   return [...track.querySelectorAll<HTMLElement>("[data-instagram-item]")].map(item=>({rect:item.getBoundingClientRect(),link:item.querySelector<HTMLElement>("[data-instagram-post]")}))
    .filter(({rect,link})=>link&&rect.right>bounds.left&&rect.left<bounds.right)
    .sort((a,b)=>a.rect.top-b.rect.top||a.rect.left-b.rect.left)
    .map(({link})=>link!);
  };
  const warm=(links:HTMLElement[])=>links.flatMap(link=>[...link.querySelectorAll<HTMLImageElement>("img")]).map(img=>{
   warmInstagramImage(img);
   return img;
  });
  const start=()=>{
   if(!alive||finished||starting||!arrived||!readyRef.current)return;
   starting=true;
   const links=visibleLinks(),photos=warm(links);
   // The loop normally admits only decoded images. Static/few-post mode also waits for its visible photos.
   void Promise.all([Promise.allSettled(photos.map(decodeWarmedInstagramImage)),import("gsap")]).then(([,module])=>{
    animation=module.gsap;
    if(!alive||finished)return;
    if(media.matches||track.getBoundingClientRect().bottom<=0||!links.length){finish();return;}
    const desktop=matchMedia("(min-width: 768px)").matches;
    const decoded=links.filter(link=>link.isConnected&&link.querySelector("img")?.naturalWidth);
    if(!decoded.length){finish();return;}
    targets=decoded;
    // Same entrance as useCatalogEntrance: desktop rise + stagger, mobile rise + subtle scale.
    animation.set(targets,{opacity:0,y:desktop?24:28,...(!desktop?{scale:.97}:{})});
    const control=root.querySelector<HTMLElement>("[data-instagram-control]");
    if(control){targets=[...targets,control];animation.set(control,{opacity:0});}
    root.setAttribute("data-instagram-entrance","running");
    clearTimeout(timer);
    timeline=animation.timeline({onComplete:finish});
    timeline.to(decoded,{opacity:1,y:0,...(!desktop?{scale:1}:{}),duration:desktop?.55:.65,stagger:desktop?.12:0,ease:desktop?"power3.out":"power2.out"},0);
    if(control)timeline.to(control,{opacity:1,duration:.35,ease:"power2.out"},.15);
   }).catch(finish);
  };
  tryStart.current=start;
  const preload=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){warm(visibleLinks());preload.disconnect();}
  },{rootMargin:deferred?"400px 0px":"1600px 0px",threshold:0});
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
    arrived=true;observer.disconnect();
    // Fail open if decoding or recovery takes too long; links must never remain invisible.
    timer=setTimeout(finish,3000);start();
   }
  },{rootMargin:"0px 0px -24px 0px",threshold:0});
  const reduced=()=>{if(media.matches)finish();};
  // Keyboard navigation or a deliberate interaction immediately completes the entrance.
  root.addEventListener("focusin",finish);root.addEventListener("pointerdown",finish);
  media.addEventListener("change",reduced);preload.observe(track);observer.observe(track);
  return()=>{
   alive=false;tryStart.current=()=>{};clear();
   preload.disconnect();observer.disconnect();media.removeEventListener("change",reduced);
   root.removeEventListener("focusin",finish);root.removeEventListener("pointerdown",finish);
   root.removeAttribute("data-instagram-entrance");
  };
 },[viewport,enabled,manual,onComplete,deferred]);
}
