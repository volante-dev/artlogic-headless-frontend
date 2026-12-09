"use client";
import {useCallback,useRef} from "react";
import {useEditorialPlayback,type PlayerFactory} from "./useEditorialPlayback";
import {PlayerChrome} from "./PlayerChrome";
import styles from "./Player.module.css";
import {useMediaDisplayContext} from "../../../lib/media/MediaDisplayProvider";
import {useSiteContent} from "../../SiteContentProvider";
import {resolveVideoSource} from "../../../lib/media/progressive-video/descriptor";
import {currentMediaPath} from "../../../lib/media/progressive-video/authorization";
import {useEditorialExecution,inertEditorialPlayer} from "../../../lib/editorial/execution";
export function NativePlayer({src,poster,label,autoplay=false,active=true,showSoundControl=true}:{src:string;poster?:string|null;label:string;autoplay?:boolean;active?:boolean;showSoundControl?:boolean}){
 const mode=useEditorialExecution(),owner=useRef(0),scope=useSiteContent().scope,context=useMediaDisplayContext();
 const assetId=/^\/editorial-assets\/([0-9a-f-]{36})(?:\?variant=original)?$/i.exec(src)?.[1],progressive=Boolean(context?.progressive&&scope==="public"&&mode!=="inert"&&assetId);
 const ref=assetId?{kind:"editorial" as const,resourceId:assetId}:null;
 const factory=useCallback<PlayerFactory>(async(host,signal,events)=>{
  if(mode==="inert")return inertEditorialPlayer();
  const video=host.querySelector("video");if(!video)throw new Error("native_player_missing");
  const token=++owner.current,owns=()=>owner.current===token;
  video.muted=true;if(!progressive){video.src=src;video.load();}
  let pending:AbortController|null=null,loaded=false;
  const playing=()=>events.playing(true),paused=()=>events.playing(false),failed=()=>events.failed();
  video.addEventListener("playing",playing);video.addEventListener("pause",paused);video.addEventListener("ended",paused);video.addEventListener("error",failed);
  const native=video as HTMLVideoElement&{webkitEnterFullscreen?:()=>void};
  return {async play(){if(!owns())return;if(progressive&&assetId&&!loaded){
    pending?.abort();const request=new AbortController();pending=request;const requestSignal=AbortSignal.any([signal,request.signal,AbortSignal.timeout(10000)]);
    try{const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;const candidate=await resolveVideoSource({kind:'editorial',resourceId:assetId,legacyPath:src},{width:host.clientWidth,height:video.clientHeight||host.clientWidth*9/16,devicePixelRatio:devicePixelRatio,fit:getComputedStyle(video).objectFit==='cover'?'cover':'contain',decorative:false,saveData:connection?.saveData===true},requestSignal);if(requestSignal.aborted||!owns())return;video.src=candidate.path;video.load();loaded=true;}catch(error){if(request.signal.aborted||signal.aborted)return;events.failed();throw error;}finally{if(pending===request)pending=null;}}
    if(owns())await video.play();
   },async pause(){pending?.abort();if(owns())video.pause();},async setMuted(value){if(owns())video.muted=value;},...(document.fullscreenEnabled||native.webkitEnterFullscreen?{async fullscreen(){if(!owns())return;if(document.fullscreenEnabled)await host.requestFullscreen();else native.webkitEnterFullscreen?.();}}:{}),async destroy(){pending?.abort();video.removeEventListener("playing",playing);video.removeEventListener("pause",paused);video.removeEventListener("ended",paused);video.removeEventListener("error",failed);if(owns()){owner.current++;video.pause();video.removeAttribute("src");video.load();}}};
 },[src,mode,progressive,assetId]);
 const {hostRef,...state}=useEditorialPlayback(factory,{active,autoplay,progressive});
 return <div data-editorial-player className={styles.player} ref={hostRef}><video className={styles.native} aria-label={label} poster={poster??(progressive&&ref?currentMediaPath(ref,"poster-w640"):undefined)} playsInline muted preload={progressive?"none":"metadata"}/><PlayerChrome state={state} showSoundControl={showSoundControl}/></div>;
}
