'use client';

import type {RefObject} from 'react';
import gsap from 'gsap';
import {useGSAP} from '@gsap/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP,ScrollTrigger);

/** A small scroll-linked offset: the title follows the page a little more slowly than its cover. */
export function useClassicHeaderParallax(header:RefObject<HTMLElement|null>,heading:RefObject<HTMLDivElement|null>,enabled:boolean,articleId:string){
 useGSAP(()=>{
  const hero=header.current,copy=heading.current;
  if(!enabled||!hero||!copy)return;
  const media=gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)',()=>{
   const tween=gsap.fromTo(copy,{y:0},{
    y:()=>Math.min(matchMedia('(max-width: 899px)').matches?24:48,hero.offsetHeight*.08),
    ease:'none',
    scrollTrigger:{trigger:hero,start:0,end:'bottom top',scrub:true,invalidateOnRefresh:true}
   });
   // Long or translated titles can change the useful scroll range after hydration.
   const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(()=>tween.scrollTrigger?.refresh());
   observer?.observe(hero);
   return()=>observer?.disconnect();
  });
  return()=>media.revert();
 },{scope:header,dependencies:[enabled,articleId],revertOnUpdate:true});
}
