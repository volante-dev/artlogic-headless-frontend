"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import type {InstagramPlacement} from "../lib/presentation/instagram-types";
import {useSiteContent} from "../components/SiteContentProvider";
import {hasRuntimeModule} from "../lib/i18n/site-messages";
import {useInstagramFeed} from "../components/instagram-strip/InstagramFeedProvider";
import {useInstagramEntrance} from "../components/instagram-strip/useInstagramEntrance";
import {useInstagramRing} from "../components/instagram-strip/useInstagramRing";
import {useInstagramPointer} from "../components/instagram-strip/useInstagramPointer";
import {warmInstagramImage} from "../components/instagram-strip/image-warming";
import {InstagramThumbnail} from "../components/instagram-strip/InstagramThumbnail";
import styles from "./InstagramStrip.module.css";
export function InstagramStrip({placement,manual=false,deferImages=false}:{placement:InstagramPlacement;manual?:boolean;deferImages?:boolean}){
 const feed=useInstagramFeed(),{messages,locale,scope}=useSiteContent(),region=useRef<HTMLElement>(null),list=useRef<HTMLUListElement>(null),viewport=useRef<HTMLDivElement>(null);
 const [entranceDone,setEntranceDone]=useState(false);
 const [visible,setVisible]=useState(false),[paused,setPaused]=useState(false),[hover,setHover]=useState(false),[engaged,setEngaged]=useState(false);
 const items=feed?.items??[],repair=feed?.repair,visibility=feed?.visibility,ids=items.map(i=>i.id),runtimeReady=hasRuntimeModule(messages,locale,"instagram_strip");
 const onMissing=useCallback((id:string)=>repair?.(id),[repair]);
 const enabled=Boolean(feed&&runtimeReady&&(items.length>0||scope==="preview"));
 useEffect(()=>{
  const node=region.current;if(!node||!visibility||!enabled)return;
  const observer=new IntersectionObserver(entries=>{const next=entries.some(e=>e.isIntersecting);setVisible(next);visibility(placement.id,next);},{rootMargin:"0px",threshold:0});
  observer.observe(node);return()=>{observer.disconnect();visibility(placement.id,false);};
 },[visibility,placement.id,enabled]);
 const motion=useInstagramRing({list,region,ids,visible,hold:paused||hover||engaged||!entranceDone,manual,onMissing});
 useInstagramEntrance(viewport,enabled&&items.length>0,!motion.available||motion.ring,manual,setEntranceDone,deferImages);
 const pointer=useInstagramPointer(motion.ring,motion.shift,setEngaged);
 const labels=messages as Readonly<Record<string,string|undefined>>,text=(key:string)=>labels["instagramStrip."+key]??"";
 if(!enabled)return null;
 if(!items.length)return scope==="preview"?<section ref={region} className={styles.section} data-instagram-preview-empty aria-label={text("region")}><p className={styles.diagnostic} role="status">{text("empty")}</p></section>:null;
 const onFocus=(id:string)=>{setPaused(true);motion.focus(id);};
 return <section id={placement.id} ref={region} className={styles.section} data-instagram-strip data-instagram-occurrence={placement.id} aria-label={text("region")} onPointerLeave={()=>setHover(false)}>
  <div ref={viewport} className={styles.viewport}>
  {motion.available&&<button type="button" className={styles.pause} aria-pressed={paused} aria-label={text(paused?"resume":"pause")} data-instagram-control onClick={()=>setPaused(v=>!v)}>{paused?<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5 13 8 4 13.5Z"/></svg>:<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zm5 0h3v10H9z"/></svg>}</button>}
  <ul ref={list} className={styles.list} data-instagram-track data-instagram-ring={String(motion.ring)} data-instagram-single={String(items.length===1)} {...pointer}>
   {items.map((item,index)=>{const kind=item.mediaType==="video"?"reel":item.mediaType==="carousel"?"carousel":"photo",date=new Intl.DateTimeFormat(locale,{dateStyle:"long"}).format(new Date(item.postedAt));const label=(item.image.alt?.trim()||text(kind)+" · "+date)+" · "+text("external");
    return <li className={styles.item} key={item.id} data-instagram-item={item.id}><a href={item.permalink} data-instagram-post={item.id} target="_blank" rel="noopener noreferrer" aria-label={label} draggable={false} onPointerEnter={e=>{if(e.pointerType==="mouse")setHover(true);}} onPointerLeave={e=>{if(e.pointerType==="mouse")setHover(false);}} onFocus={e=>{if(e.currentTarget.matches(":focus-visible")){const image=e.currentTarget.querySelector("img");if(image)warmInstagramImage(image);onFocus(item.id);}}} onClick={e=>{if(feed?.projection.feed?.validUntil&&Date.parse(feed.projection.feed.validUntil)<=Date.now())e.preventDefault();}}><InstagramThumbnail key={item.image.assetId+":"+(feed?.retry(item.id)??0)} item={item} priority={!deferImages&&index<6} deferred={deferImages} failed={onMissing}/></a></li>;
   })}
  </ul>
  </div>
 </section>;
}
