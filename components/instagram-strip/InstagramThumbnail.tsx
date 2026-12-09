"use client";
/* Existing prepared covers are selected by the browser, not transformed by Next Image. */
/* eslint-disable @next/next/no-img-element */
import {useCallback,useEffect,useLayoutEffect,useRef,useState} from "react";
import {warmInstagramImage} from "./image-warming";
import type {InstagramStripItem} from "../../lib/presentation/instagram-types";
export function InstagramThumbnail({item,priority,deferred=false,failed}:{item:InstagramStripItem;priority:boolean;deferred?:boolean;failed:(id:string)=>void}){
 const variants=[...item.image.variants].sort((a,b)=>a.width-b.width),largest=variants.at(-1),img=useRef<HTMLImageElement>(null);
 const [admitted,setAdmitted]=useState(false),ready=!deferred||admitted;
 useLayoutEffect(()=>{
  const node=img.current;if(!deferred||!node||admitted)return;
  const admit=()=>setAdmitted(true);
  node.addEventListener("instagram:warm",admit);
  if(node.dataset.instagramWarm==="true")admit();
  let observer:IntersectionObserver|undefined;
  if(typeof IntersectionObserver==="undefined")admit();
  else {observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){warmInstagramImage(node);observer?.disconnect();}},{rootMargin:"400px 0px",threshold:0});observer.observe(node);}
  return()=>{node.removeEventListener("instagram:warm",admit);observer?.disconnect();};
 },[deferred,admitted]);
 const decoded=useCallback((node:HTMLImageElement)=>{
  if(!node.complete||!node.naturalWidth)return;
  const src=node.currentSrc;
  void node.decode().then(()=>{if(node.isConnected&&node.currentSrc===src)node.dataset.instagramImageReady="true";}).catch(()=>{if(node.isConnected&&node.currentSrc===src&&node.complete)failed(item.id);});
 },[failed,item.id])
 useEffect(()=>{const node=img.current;if(!node||!ready)return;if(node.complete&&node.currentSrc&&!node.naturalWidth)failed(item.id);else decoded(node);},[largest?.url,decoded,failed,item.id,ready]);
 if(!largest)return null;
 return <img ref={img} src={ready?largest.url:undefined} srcSet={ready?variants.map(v=>v.url+" "+v.width+"w").join(", "):undefined} sizes="(max-width: 767px) and (orientation: portrait) 26.4svh, (max-width: 767px) clamp(96px,28svh,160px), (min-width: 1360px) 340px, (min-width: 800px) 25vw, 200px" width={item.image.width} height={item.image.height} alt="" draggable={false} referrerPolicy="no-referrer" loading={priority||deferred&&admitted?"eager":"lazy"} fetchPriority={deferred?"low":priority?"high":"auto"} decoding="async" onLoad={e=>decoded(e.currentTarget)} onError={()=>{if(ready)failed(item.id);}}/>;
}
