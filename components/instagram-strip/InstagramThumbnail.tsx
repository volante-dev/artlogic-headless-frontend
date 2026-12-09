"use client";
/* Existing prepared covers are selected by the browser, not transformed by Next Image. */
/* eslint-disable @next/next/no-img-element */
import {useCallback,useEffect,useRef} from "react";
import type {InstagramStripItem} from "../../lib/presentation/instagram-types";
export function InstagramThumbnail({item,priority,failed}:{item:InstagramStripItem;priority:boolean;failed:(id:string)=>void}){
 const variants=[...item.image.variants].sort((a,b)=>a.width-b.width),largest=variants.at(-1),img=useRef<HTMLImageElement>(null);
 const decoded=useCallback((node:HTMLImageElement)=>{
  if(!node.complete||!node.naturalWidth)return;
  const src=node.currentSrc;
  void node.decode().then(()=>{if(node.isConnected&&node.currentSrc===src)node.dataset.instagramImageReady="true";}).catch(()=>{if(node.isConnected&&node.currentSrc===src&&node.complete)failed(item.id);});
 },[failed,item.id])
 useEffect(()=>{const node=img.current;if(!node)return;if(node.complete&&node.currentSrc&&!node.naturalWidth)failed(item.id);else decoded(node);},[largest?.url,decoded,failed,item.id]);
 if(!largest)return null;
 return <img ref={img} src={largest.url} srcSet={variants.map(v=>v.url+" "+v.width+"w").join(", ")} sizes="(max-width: 767px) and (orientation: portrait) 26.4svh, (max-width: 767px) clamp(96px,28svh,160px), (min-width: 1360px) 340px, (min-width: 800px) 25vw, 200px" width={item.image.width} height={item.image.height} alt="" draggable={false} referrerPolicy="no-referrer" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async" onLoad={e=>decoded(e.currentTarget)} onError={()=>failed(item.id)}/>;
}
