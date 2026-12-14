"use client";
import {readMasterpieceExperience} from '../../lib/masterpieces/browser';
import {useArtworkView} from "./ArtworkViewProvider";
import {RattonArtworkVisitBoundary} from "./ratton/RattonArtworkVisitBoundary";
import {ArtworkInitialDocument} from "./ArtworkInitialDocument";
import {claimArtworkDocument,markArtworkDocumentReady} from "../../lib/artworks/document-state";
import {useLayoutEffect,useRef,useState,type ReactNode} from "react";
import {useRouter} from "next/navigation";
import type {GalleryExperience} from "../../lib/artworks/types";
import type {PublicPresentation} from "../../lib/presentation/types";
import {readArtworkExperience,ArtworkReadError} from "../../lib/artworks/browser";
import {ArtworkRouteState} from "./ArtworkRouteState";
import {ArtworkDocumentRenderer} from "../../page-composer/ArtworkDocumentRenderer";
import {useArtworkNavigation} from "./ArtworkNavigationContext";
import {useSiteContent} from "../SiteContentProvider";
import {SiteThemeProvider} from "../../branding/SiteThemeProvider";
import {useSiteLocale} from "../SiteLocaleBoundary";
import {ArtworkInteractionBoundary} from "./ArtworkInteractionBoundary";
import styles from "./ArtworkDocument.module.css";
type Reading={generation:number;data:GalleryExperience|null;status:number|null;owner?:number};
/** Adopt the server-validated document; only history reactivation or an explicit retry rereads it. */
function ArtworkFreshnessContent({initial,presentation,siteName,demonstration,supplementalContent,optimized=false,collection="artworks"}:{optimized?:boolean;collection?:"artworks"|"masterpieces";initial:GalleryExperience;presentation:PublicPresentation;siteName:string;demonstration?:boolean;supplementalContent?:ReactNode}){
  const router=useRouter(),navigation=useArtworkNavigation(),generation=useRef(0),content=useRef<HTMLDivElement>(null),restored=useRef(0),[attempt,retry]=useState(0);
  const notePublicAddress=navigation?.notePublicAddress;
  const visit=navigation?.visit,visitGeneration=visit?.generation,visitSignal=visit?.signal;
  const requiresFreshRead=navigation?.requiresFreshRead,acceptsVisit=navigation?.acceptsVisit,markVisit=navigation?.markVisit,restartVisit=navigation?.restartVisit;
  const rememberVisual=navigation?.rememberVisual,readVisual=navigation?.readVisual,visitToken=navigation?.visitToken,activation=navigation?.activation??0;
  const readingToken=useRef<string|null>(null);
  const lastActivation=useRef(activation),lastAttempt=useRef(attempt);
  const {messages}=useSiteContent(),genericTitle=messages["gallery.presentation"]+" — "+siteName,untitled=messages["artwork.untitled"];
  const translation=useSiteLocale()?.translation,translated=translation?.artwork?.artwork.id===initial.artwork.id&&translation.presentation.releaseId===presentation.releaseId?translation:null;
  const liveLocale=useRef({genericTitle,locale:initial.locale});
  useLayoutEffect(()=>{liveLocale.current={genericTitle,locale:translated?.locale??initial.locale};},[genericTitle,translated?.locale,initial.locale]);
  const [reading,setReading]=useState<Reading>({generation:0,data:optimized?initial:null,status:null});
  const visibleData=reading.data&&translated?.artwork&&reading.data.locale!==translated.locale?translated.artwork:reading.data;
  useLayoutEffect(()=>{
    if(navigation?.acceptsVisit&&visitGeneration===undefined)return;
    if(visitGeneration!==undefined&&acceptsVisit&&!acceptsVisit(visitGeneration))return;
    if(!claimArtworkDocument())return;
    const validVisit=()=>visitGeneration===undefined||!acceptsVisit||acceptsVisit(visitGeneration);
    const wrapper=content.current,epoch=generation,visualToken=visitToken?.()??null;
    readingToken.current=visualToken;
    let request:AbortController|null=null,alive=true,hasData=false;
    const adopt=(data:GalleryExperience)=>{
      if(!validVisit())return;
      hasData=true;if(data.artwork.publicAddress)notePublicAddress?.(data.artwork.publicAddress);
      setReading({generation:++generation.current,data,status:null,owner:visitGeneration});
      if(visitGeneration!==undefined)markVisit?.(visitGeneration,"essentialReady");
    };
    const validate=async()=>{
      const dialog=wrapper?.closest<HTMLElement>("[role=dialog]");if(hasData&&dialog)rememberVisual?.(dialog.scrollTop,visualToken);hasData=false;
      request?.abort();request=new AbortController();const current=++generation.current,signal=AbortSignal.any([request.signal,visitSignal??AbortSignal.timeout(10000)]);
      if(wrapper)wrapper.style.visibility="hidden";
      document.title=liveLocale.current.genericTitle;
      setReading({generation:current,data:null,status:null,owner:visitGeneration});
      try{
        const data=await (collection==="masterpieces"?readMasterpieceExperience(initial.artwork.slug,liveLocale.current.locale,signal):readArtworkExperience(initial.artwork.id,liveLocale.current.locale,signal,optimized));
        if(!alive||current!==generation.current||!validVisit())return;
        if(data.artwork.id!==initial.artwork.id)throw new ArtworkReadError(503);
        if(collection!=="masterpieces"&&data.presentationReleaseId!==presentation.releaseId){router.refresh();setReading({generation:current,data:null,status:503});return;}
        hasData=true;if(data.artwork.publicAddress)notePublicAddress?.(data.artwork.publicAddress);setReading({generation:current,data,status:null,owner:visitGeneration});
        if(visitGeneration!==undefined)markVisit?.(visitGeneration,"essentialReady");
      }catch(error){if(!alive||request.signal.aborted||current!==generation.current)return;setReading({generation:current,data:null,status:error instanceof ArtworkReadError?error.status:503});}
    };
    const reactivated=lastActivation.current!==activation,requested=lastAttempt.current!==attempt;
    lastActivation.current=activation;lastAttempt.current=attempt;
    if(reactivated||requested||requiresFreshRead)void validate();else adopt(initial);
    const revalidate=()=>void validate();window.addEventListener("artwork-revalidate",revalidate);
    return ()=>{const dialog=wrapper?.closest<HTMLElement>("[role=dialog]");if(hasData&&dialog)rememberVisual?.(dialog.scrollTop,visualToken);alive=false;request?.abort();epoch.current++;if(wrapper)wrapper.style.visibility="hidden";window.removeEventListener("artwork-revalidate",revalidate);};
  // A generation stays owned after readiness; clearing requiresFreshRead does
  // not restart a successful read or re-adopt its previous server payload.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[initial,presentation.releaseId,attempt,router,rememberVisual,visitToken,activation,notePublicAddress,collection,optimized,visitGeneration,visitSignal,acceptsVisit,markVisit]);
  useLayoutEffect(()=>{
    if(!optimized)return;
    const suspend=()=>{document.documentElement.dataset.artworkDocumentSuspended="true";document.title=liveLocale.current.genericTitle;};
    const restore=(event:PageTransitionEvent)=>{if(!event.persisted)return;suspend();if(restartVisit?.()==null)retry(n=>n+1);};
    addEventListener("pagehide",suspend);addEventListener("pageshow",restore);
    return()=>{removeEventListener("pagehide",suspend);removeEventListener("pageshow",restore);delete document.documentElement.dataset.artworkDocumentSuspended;};
  },[optimized,restartVisit]);
  useLayoutEffect(()=>{
    if(!content.current)return;const valid=reading.data&&reading.generation===generation.current&&reading.owner===visitGeneration;content.current.style.visibility=valid?"visible":"hidden";
    document.title=valid?(visibleData!.artwork.title??untitled)+" — "+siteName:genericTitle;
    if(valid)delete document.documentElement.dataset.artworkDocumentSuspended;
    if(valid&&restored.current!==reading.generation){
      restored.current=reading.generation;content.current.closest<HTMLElement>("[role=dialog]")?.scrollTo({top:readVisual?.(readingToken.current)??0,behavior:"instant"});
      window.dispatchEvent(new CustomEvent("artwork-origin-ready",{detail:{nonce:crypto.randomUUID(),href:location.pathname+location.search}}));
    }
  },[reading,visibleData,readVisual,genericTitle,untitled,siteName,visitGeneration]);
  useLayoutEffect(()=>{
    if(!visibleData||reading.owner!==visitGeneration||(visitGeneration!==undefined&&visit?.state==="ready"))return;
    let frame=0,stopped=false;
    const check=()=>{
      if(stopped||visitGeneration!==undefined&&acceptsVisit&&!acceptsVisit(visitGeneration))return;
      const root=content.current?.querySelector<HTMLElement>("[data-artwork-experience]");
      const heading=root?.querySelector<HTMLElement>("h1");
      const dialog=content.current?.closest("[role=dialog]");
      const close=dialog?.querySelector<HTMLElement>("[data-artwork-dialog-controls] a");
      const selected=root?.querySelector('[data-ratton-current],[data-artwork-entry-media] [data-active="true"]')??root;
      const image=selected?.querySelector<HTMLImageElement>("img");
      const terminalPhoto=Boolean(selected?.querySelector('[data-testid="media-load-terminal"],[data-image-fallback],[data-artwork-photo-unavailable]'));
      const readyImage=!visibleData.artwork.media.length||Boolean(image?.complete&&image.naturalWidth&&image.checkVisibility({opacityProperty:true,visibilityProperty:true}))||terminalPhoto;
      if(root?.dataset.enhanced!=="false"&&heading?.checkVisibility({opacityProperty:true,visibilityProperty:true})&&close?.checkVisibility({opacityProperty:true,visibilityProperty:true})&&readyImage){
        if(visitGeneration===undefined)markArtworkDocumentReady();else markVisit?.(visitGeneration,"ready");
      }else frame=requestAnimationFrame(check);
    };
    frame=requestAnimationFrame(check);
    return()=>{stopped=true;cancelAnimationFrame(frame);};
  },[visibleData,reading.owner,visitGeneration,visit?.state,acceptsVisit,markVisit]);
  return <>
    {!optimized&&reading.generation===0&&<ArtworkInitialDocument content={initial}/>}
    {!reading.data&&<ArtworkRouteState key={reading.generation} status={reading.status===404?"unavailable":reading.status?"error":"loading"} retry={()=>retry(n=>n+1)}/>}
    <div ref={content} className={optimized?styles.optimizedView:undefined} data-artwork-document-view={optimized||undefined} style={optimized&&visibleData?undefined:{visibility:"hidden"}}>{visibleData&&<SiteThemeProvider theme={presentation.theme} fonts={presentation.fontFiles} loader={presentation.loader}><ArtworkDocumentRenderer optimized={optimized} supplementalContent={visibleData.locale===initial.locale?supplementalContent:undefined} presentation={translated?.presentation??presentation} content={visibleData} siteName={siteName} demonstration={demonstration}/></SiteThemeProvider>}</div>
  </>;
}

export function ArtworkFreshnessBoundary(props:Parameters<typeof ArtworkFreshnessContent>[0]){const view=useArtworkView();if(view==="lucas-ratton")return <RattonArtworkVisitBoundary artworkId={props.initial.artwork.id} mediaIds={props.initial.artwork.media.map(m=>m.id)}><ArtworkFreshnessContent {...props}/></RattonArtworkVisitBoundary>;return <ArtworkInteractionBoundary key={props.initial.artwork.id} artworkId={props.initial.artwork.id} mediaIds={props.initial.artwork.media.map(m=>m.id)}><ArtworkFreshnessContent {...props}/></ArtworkInteractionBoundary>;}
