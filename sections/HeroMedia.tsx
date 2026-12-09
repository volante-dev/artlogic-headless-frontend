"use client";
import {useState,useEffect} from "react";
import {useProgressiveVideo} from "../lib/media/progressive-video/useProgressiveVideo";
import {currentMediaPath} from "../lib/media/progressive-video/authorization";
import {HeroWebpOverlay} from "../components/HeroWebpOverlay";
import {presentationImageDescriptor} from "../lib/media/presentation-image-descriptor";
import {useMediaDisplayContext} from "../lib/media/MediaDisplayProvider";
import {detailImageSizes} from "../lib/media/public-image-sizes";
import {PublicAssetImage as Image} from "@/components/PublicAssetImage";
import type {PresentationSection} from "../lib/presentation/types";
import {presentationAssetPath} from "../lib/presentation/types";
import styles from "./HeroMedia.module.css";
import {useHeroPlayback} from "./useHeroPlayback";
import {useSiteContent} from "../components/SiteContentProvider";
import {Typography} from "../components/ui/Typography";
import {Link} from "../components/ui/Link";
import {presentationHref} from "../lib/presentation/links";
export type HeroMediaSection=Extract<PresentationSection,{type:"heroMedia"}>;
export interface HeroMediaProps {section:HeroMediaSection;siteName?:string;demonstration?:boolean;exploreTarget?:string;headingLevel?:"h1"|"h2";prioritizeHeroPoster?:boolean}
export function HeroMedia({section,siteName,headingLevel="h1",prioritizeHeroPoster=false}:HeroMediaProps){
  const mediaContext=useMediaDisplayContext(),responsive=mediaContext?.responsive;
  const {poster,video,mobileVideo,overlay,heading,introduction,link,linkLabel,focalPoint}=section.props;
  const [dismissedOverlay,setDismissedOverlay]=useState<string|null>(null);
  const [readyPoster,setReadyPoster]=useState<string|null>(null);
  const {messages,locale,defaultLocale,scope}=useSiteContent(),progressive=mediaContext?.progressive===true&&scope==='public';
  const posterFirst=(prioritizeHeroPoster||progressive)&&Boolean(poster),videoReady=!posterFirst||readyPoster===poster?.id;
  const releasePoster=()=>{if(poster)setReadyPoster(poster.id);};
  const [mobile,setMobile]=useState<boolean|null>(null);useEffect(()=>{const media=matchMedia('(max-width: 767px)');const update=()=>setMobile(media.matches);update();media.addEventListener('change',update);return()=>media.removeEventListener('change',update);},[]);
  const selected=(mobile?mobileVideo??video:video??mobileVideo);
  const legacy=useHeroPlayback(!progressive&&Boolean(video||mobileVideo)&&videoReady,(video?.id??"")+":"+(mobileVideo?.id??""));
  const optimized=useProgressiveVideo({enabled:progressive,source:selected&&(mobile!==null||Boolean(!mobileVideo))?{kind:'presentation',resourceId:selected.id,legacyPath:presentationAssetPath(selected.path,scope)}:null,autoplay:true,posterReady:poster?readyPoster===poster.id:readyPoster===selected?.id,decorative:true});
  const {video:videoRef,playing,toggle}=progressive?optimized:legacy;
  const href=presentationHref(link??{kind:"page",pageKey:"artworks"},locale,defaultLocale),posterPath=poster?presentationAssetPath(poster.path,scope):undefined;
  const generatedPoster=progressive&&mobile!==null&&!poster&&selected?currentMediaPath({kind:"presentation",resourceId:selected.id},mobile?"poster-w640":"poster-w1280"):undefined;
  const title=heading?.trim();
  const position=focalPoint?`${focalPoint.x*100}% ${focalPoint.y*100}%`:"50% 50%";
  return <section className={`${styles.hero} ${section.variant==="centered"?styles.centered:""}`} data-testid="hero-media" aria-labelledby={section.id+"-heading"}>
    {/* The synthetic fixture originates at public/demo/projection-poster.png; production media always use the authorized relay. */}
    {posterPath&&<Image descriptor={presentationImageDescriptor(poster)} unoptimized fill priority sizes={poster?.width&&poster.height?detailImageSizes(poster.width/poster.height):"100vw"} src={posterPath} {...(posterFirst?{onLoad:(event:React.SyntheticEvent<HTMLImageElement>)=>{const img=event.currentTarget;void img.decode().catch(()=>undefined).finally(releasePoster);},onError:releasePoster}:{})} alt="" className={styles.media} style={{objectPosition:position}}/>}
    {generatedPoster&&<Image unoptimized fill priority sizes="100vw" src={generatedPoster} alt="" className={styles.media} style={{objectPosition:position}} onLoad={()=>setReadyPoster(selected?.id??null)} onError={()=>setReadyPoster(selected?.id??null)}/>}
    {(video||mobileVideo)&&<video ref={videoRef} data-progressive-frame={progressive?optimized.hasFrame:undefined} className={styles.media} style={{objectPosition:position,...(progressive?{opacity:optimized.hasFrame?1:0,transition:"var(--hero-video-transition,opacity 180ms ease)"}:{})}} poster={progressive||posterFirst||responsive&&scope==="public"?undefined:posterPath} muted loop playsInline preload={progressive?"none":videoReady?"auto":"none"} aria-hidden="true" tabIndex={-1}>
      {!progressive&&mobileVideo&&<source src={presentationAssetPath(mobileVideo.path,scope)} type={mobileVideo.mimeType} media="(max-width: 767px)"/>}
      {!progressive&&<source src={presentationAssetPath((video??mobileVideo)!.path,scope)} type={(video??mobileVideo)!.mimeType}/>}
    </video>}
    {overlay&&videoReady&&dismissedOverlay!==overlay.id&&<HeroWebpOverlay key={overlay.id} asset={overlay} scope={scope} className={styles.overlay}/>}
    <div className={styles.invitation}>
      {/* Title and introduction are optional (link only, introduction + link, title + link). A disabled title keeps an accessible page heading. */}
      <Typography id={section.id+"-heading"} variant="h1" component={headingLevel} className={title?styles.title:styles.srOnly}>{title||siteName||messages["nav.artworks"]}</Typography>
      {introduction?.trim()&&<Typography className={styles.introduction}>{introduction}</Typography>}
      <Link href={href} className={styles.discover} sx={{color:"inherit","&:hover":{color:"inherit"}}}>{linkLabel||messages["error.viewArtworks"]}<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 19 19 5M5 5h14v14"/></svg></Link>
    </div>
    <div className={styles.controls}>
      {(video||mobileVideo)&&<button type="button" className={styles.control} aria-label={messages[playing?"video.pause":"video.play"]} onClick={()=>{if(!videoReady)releasePoster();if(playing&&overlay)setDismissedOverlay(overlay.id);toggle();}}>
        <span className={styles.playbackIcon}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{playing?<path d="M8 3v18M16 3v18"/>:<path d="m7 3 13 9-13 9Z"/>}</svg></span>
      </button>}
    </div>
  </section>;
}
