"use client";
import {useLayoutEffect,useRef} from "react";
import {useArtworkNavigation} from "./ArtworkNavigationContext";
import {useArtworkOpening} from "./ArtworkOpeningBoundary";
import {useSiteContent} from "../SiteContentProvider";
import {Typography} from "../ui/Typography";
import {Button} from "../ui/Button";
import styles from "./ArtworkDialogShell.module.css";
export function ArtworkRouteState({status="loading",retry,ownsRetry=false}:{ownsRetry?:boolean;status?:"loading"|"unavailable"|"error";retry?:()=>void}){
 const {messages}=useSiteContent(),opening=useArtworkOpening(),navigation=useArtworkNavigation();
 const markVisit=navigation?.markVisit,generation=navigation?.visit?.generation;
 const owner=useRef(generation);
 useLayoutEffect(()=>{if(status!=="loading"){opening?.finish();if(owner.current===undefined)owner.current=generation;if(owner.current!==undefined&&owner.current===generation)markVisit?.(owner.current,status);}},[opening,status,markVisit,generation]);
 if(status==="loading")return <span data-artwork-route-state="loading" className={styles.srOnly} role="status">{messages["catalog.loading"]}</span>;
 return <div data-artwork-route-state={status} className={styles.errorState}>
  <Typography role="status">{messages[status==="unavailable"?"gallery.unavailable":"catalog.errorMessage"]}</Typography>
  {status==="error"&&retry&&<Button onClick={()=>{if(!ownsRetry)navigation?.restartVisit?.();retry();}}>{messages["catalog.retry"]}</Button>}
 </div>;
}
