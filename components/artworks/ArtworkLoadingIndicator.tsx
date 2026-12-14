"use client";
import {useEffect,useState} from "react";
import type {ArtworkLoaderPreview} from "../../lib/artworks/artwork-document-validate";
import styles from "./ArtworkDialogShell.module.css";

export function ArtworkLoadingIndicator({pending,started,preview}:{pending:boolean;started?:number;preview?:ArtworkLoaderPreview|null}){
 const key=preview?preview.version+":"+(started??"direct"):undefined;
 const [active,setActive]=useState<string>();
 const [failed,setFailed]=useState<string>();
 useEffect(()=>{
  if(!pending||!key)return;
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  let timer:number|undefined;
  const schedule=()=>{
   window.clearTimeout(timer);
   setActive(undefined);
   if(preference.matches||document.hidden)return;
   timer=window.setTimeout(()=>{if(!document.hidden&&!preference.matches)setActive(key);},Math.max(0,500-(performance.now()-(started??performance.now()))));
  };
  schedule();
  preference.addEventListener("change",schedule);
  document.addEventListener("visibilitychange",schedule);
  return()=>{
   window.clearTimeout(timer);
   preference.removeEventListener("change",schedule);
   document.removeEventListener("visibilitychange",schedule);
  };
 },[pending,key,started]);
 if(!pending)return null;
 if(preview&&key&&active===key&&failed!==key){
  // The exact derivative has its own authorization and may fail independently.
  // eslint-disable-next-line @next/next/no-img-element
  return <img key={key} src={preview.path} width={preview.width} height={preview.height} alt="" className={styles.documentLoaderImage} onError={()=>setFailed(key)}/>;
 }
 return <span aria-hidden="true" className={styles.documentLoader}/>;
}
