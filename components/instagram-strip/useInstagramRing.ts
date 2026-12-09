"use client";
import {useCallback,useEffect,useLayoutEffect,useRef,useState,type RefObject} from "react";
import {useEditorialPageVisible,useEditorialReducedMotion} from "../../lib/editorial/preferences";
import {warmInstagramImage} from "./image-warming";
import {focusPhase,makeRing,ringPhase,ringPosition,ringSpeed,type RingGeometry} from "./ring";

type Options={list:RefObject<HTMLUListElement|null>;region:RefObject<HTMLElement|null>;ids:readonly string[];visible:boolean;hold:boolean;manual?:boolean;onMissing:(id:string)=>void};
function clearTile(node:HTMLElement){node.style.removeProperty("transform");node.removeAttribute("data-instagram-row");}
function positionTile(node:HTMLElement,x:number,y:number,row:number){node.style.transform="translate3d("+x+"px,"+y+"px,0)";node.setAttribute("data-instagram-row",String(row));}
function blocked(node:HTMLElement){
 if(node.closest("[inert]"))return true;
 const modal=document.querySelector<HTMLElement>('[aria-modal="true"]:not([aria-hidden="true"])');
 return Boolean(modal&&!modal.contains(node));
}
export function useInstagramRing({list,region,ids,visible,hold,manual=false,onMissing}:Options){
 const prefersReduced=useEditorialReducedMotion(),reduced=prefersReduced||manual,pageVisible=useEditorialPageVisible();
 const [mode,setMode]=useState(false),[canMove,setCanMove]=useState(false),modeRef=useRef(false);
 const phase=useRef(0),geometry=useRef<RingGeometry|null>(null),lastItems=useRef<readonly string[]>(ids),items=useRef<HTMLLIElement[]>([]);
 const missing=useRef(new Map<string,number>());
 const [blockedState,setBlocked]=useState(false);
 const idKey=ids.join(":");
 const paint=useCallback(()=>{
  const ring=geometry.current;if(!ring||!ring.canMove)return;
  for(let i=0;i<items.current.length;i++){
   const li=items.current[i]!,p=ringPosition(ring,i,phase.current);
   positionTile(li,p.x,p.y,p.row);
  }
 },[]);
 useLayoutEffect(()=>{
  const node=list.current;if(!node)return;
  const previous=lastItems.current,newItems=Array.from(node.querySelectorAll<HTMLLIElement>("[data-instagram-item]"));
  const old=geometry.current,oldNodes=items.current;
  // Preserve one visible logical item and its phase when the recent window changes.
  const focused=node.contains(document.activeElement)?(document.activeElement?.closest<HTMLElement>("[data-instagram-item]")?.dataset.instagramItem):null;
  const retained=old?.canMove?previous.map((id,index)=>({id,index,p:ringPosition(old,index,phase.current)})).filter(x=>ids.includes(x.id)&&x.p.x+old.width>0&&x.p.x<old.viewport):[];
  let anchor:typeof retained[number]|undefined=retained.find(x=>x.id===focused)??retained[0];
  items.current=newItems;lastItems.current=ids;
  for(const stale of oldNodes)if(!newItems.includes(stale))clearTile(stale);
  const measure=()=>{
   const first=items.current[0];if(!first)return;
   const style=getComputedStyle(node),gap=Number.parseFloat(style.columnGap)||0,rowGap=Number.parseFloat(style.rowGap)||0,mobile=style.getPropertyValue("--instagram-rows").trim()==="2",rect=first.getBoundingClientRect();
   const next=makeRing(items.current.length,rect.width,rect.height,gap,rowGap,node.clientWidth,mobile);
   const oldRing=geometry.current;
   if(anchor&&ids.includes(anchor.id)){
    const i=ids.indexOf(anchor.id),p=ringPosition(next,i,phase.current);
    const x=anchor.p.x*(next.width/(old?.width||next.width));
    phase.current=ringPhase(next,phase.current+p.x-x);anchor=undefined;
   }else if(oldRing&&oldRing.step>0)phase.current=ringPhase(next,phase.current/oldRing.step*next.step);
   geometry.current=next;setCanMove(next.canMove);
   if(reduced||!next.canMove){modeRef.current=false;setMode(false);for(const li of items.current)clearTile(li);return;}
   // Enable the loop only after the actual first visible window (plus preceding partial mobile tile) has decoded.
   if(!modeRef.current&&!reduced)node.scrollTo({left:0,behavior:"instant"});
   if(modeRef.current)paint();
  };
  measure();
  const resize=new ResizeObserver(measure);resize.observe(node);if(newItems[0])resize.observe(newItems[0]);
  return()=>resize.disconnect();
 // Recompute on window/selection changes, not on frame updates.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[idKey,reduced,list,paint]);
 useEffect(()=>{
  const node=region.current;if(!node||!visible)return;
  const read=()=>setBlocked(blocked(node));read();const observer=new MutationObserver(read);
  observer.observe(document.body,{attributes:true,attributeFilter:["inert","aria-modal","aria-hidden"],subtree:true,childList:true});return()=>observer.disconnect();
 },[region,visible]);
 useLayoutEffect(()=>{if(mode)paint();},[mode,paint]);
 const shift=useCallback((dx:number)=>{
  const g=geometry.current;if(!g?.canMove||!mode||reduced)return;
  phase.current=ringPhase(g,phase.current+dx);paint();
 },[mode,reduced,paint]);
 function focus(id:string){
  const g=geometry.current,index=lastItems.current.indexOf(id);if(index<0)return;
  if(mode&&g?.canMove){phase.current=focusPhase(g,index,phase.current);paint();list.current?.scrollTo({left:0,behavior:"instant"});}
  else {const node=list.current,li=items.current[index];if(node&&li){const rect=li.getBoundingClientRect(),outer=node.getBoundingClientRect();if(rect.left<outer.left)node.scrollBy({left:-(outer.left-rect.left),behavior:"instant"});else if(rect.right>outer.right)node.scrollBy({left:rect.right-outer.right,behavior:"instant"});}}
 }
 useEffect(()=>{
  if(!visible||!pageVisible||!canMove||reduced||blockedState){return;}
  const node=list.current;if(!node)return;
  let frame=0,stopped=false,last=0,activated=mode;
  const readyAt=(now:number,proposed:number)=>{
   const ring=geometry.current;if(!ring?.canMove)return false;
   let decoded=true;
   for(let i=0;i<items.current.length;i++){
    const li=items.current[i]!,id=li.dataset.instagramItem!,p=ringPosition(ring,i,proposed);
    if(p.x+ring.width<=-ring.pitch||p.x>=ring.viewport+ring.pitch*2)continue;
    const img=li.querySelector("img");if(img&&img.dataset.instagramWarm!=="true")warmInstagramImage(img);
    if(p.x+ring.width<=0||p.x>=ring.viewport)continue;
    if(img?.dataset.instagramImageReady==="true"){missing.current.delete(id);continue;}
    decoded=false;const since=missing.current.get(id);if(since===undefined)missing.current.set(id,now);else if(now-since>2200){missing.current.delete(id);onMissing(id);}
   }return decoded;
  };
  const tick=(now:number)=>{
   if(stopped)return;
   const ring=geometry.current;if(!ring?.canMove)return;
   if(!activated){if(readyAt(now,phase.current)){activated=true;modeRef.current=true;setMode(true);return;}else {frame=requestAnimationFrame(tick);return;}}
   // Pause does not discard the phase. Keep the next approaching image warm before any entry.
   const next=ringPhase(ring,phase.current+Math.min(last?now-last:0,50)/1000*ringSpeed(ring));
   if(!hold&&readyAt(now,next)){phase.current=next;paint();}
   last=now;
   if(!hold||!mode)frame=requestAnimationFrame(tick);
  };
  // Paused mode needs no animation ticker; initial readiness may finish independently.
  if(!mode||!hold)frame=requestAnimationFrame(tick);
  return()=>{stopped=true;cancelAnimationFrame(frame);};
 },[visible,pageVisible,canMove,reduced,blockedState,hold,mode,list,paint,onMissing,idKey]);
 return {ring:mode&&canMove&&!reduced,available:canMove&&!reduced,reduced,shift,focus};
}
