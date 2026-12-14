"use client";
import {artworkHref} from '../../lib/artworks/artwork-href';
import{useEditorialSurface}from"../editorial/immersive/EditorialInteractionProvider";
import {useRef,useState,useEffect,useLayoutEffect,useCallback,useMemo,type ReactNode} from "react";
import {useRouter,usePathname,useSelectedLayoutSegments} from "next/navigation";
import {ArtworkVisits,type ArtworkOrigin,type ArtworkActivation} from "../../lib/artworks/navigation";
import {classifyRoute,localizedPath} from "../../lib/i18n/routes";
import {useSiteContent} from "../SiteContentProvider";
import {ArtworkNavigationContext} from "./ArtworkNavigationContext";
import {useOptimizedArtworkView} from "./ArtworkViewProvider";
import {ArtworkDialogShell} from "./ArtworkDialogShell";
import {ArtworkReturnOverlay} from "./ArtworkReturnOverlay";
import styles from "./ArtworkDialogShell.module.css";
import {ArtworkRouteState} from "./ArtworkRouteState";
import type {MobileArtworkVisualSnapshot} from "../../lib/artworks/interaction";
import {useArtworkOpening} from "./ArtworkOpeningBoundary";
import {useSiteLocale} from "../SiteLocaleBoundary";
import {ArtworkVisitState,type ArtworkVisitSnapshot} from "../../lib/artworks/artwork-visit-state";
import {artworkDocumentStartedAt,artworkDocumentNativeTerminal,cancelArtworkDocumentWatchdog,markArtworkDocumentReady,markArtworkDocumentError} from "../../lib/artworks/document-state";

const stateKey="artlogicArtworkVisit";
type Pending={reference:string;locale:string;href:string;generation:number};
type Restore={origin:ArtworkOrigin};
export function ArtworkNavigationBoundary({children,artwork,canonical}:{children:ReactNode;artwork:ReactNode;canonical:ReactNode}){
 const optimized=useOptimizedArtworkView();
  const opening=useArtworkOpening(),site=useSiteContent(),dynamic=useSiteLocale(),router=useRouter(),pathname=usePathname(),segments=useSelectedLayoutSegments("artwork"),canonicalSegments=useSelectedLayoutSegments(),slot=segments.join("|");
  const policy=useMemo(()=>({defaultLocale:site.defaultLocale,locales:site.locales.map(code=>({code,label:code}))}),[site.defaultLocale,site.locales]);
  const route=classifyRoute(pathname,policy),isArtwork=route.kind==="artwork"||route.kind==="masterpiece",collection=route.kind==="masterpiece"?"masterpieces":"artworks",intercepted=segments.some(segment=>segment==="(.)artworks"||segment==="artworks"||segment==="(.)masterpieces"||segment==="masterpieces");
  // A direct document retained by Next must never become the background of an intercepted document.
  const canonicalDocument=canonicalSegments.some((segment,index)=>(segment==="artworks"||segment==="masterpieces")&&Boolean(canonicalSegments[index+1]));
  const visits=useRef<ArtworkVisits|null>(null);if(visits.current===null){visits.current=new ArtworkVisits();}
  const background=useRef<HTMLDivElement>(null),container=useRef<HTMLDivElement>(null),committing=useRef<{href:string;from:string;token:string}|null>(null);
  const [pending,setPending]=useState<Pending|null>(null),[restoring,setRestoring]=useState<Restore|null>(null),[activation,setActivation]=useState(0);
  const [visit,setVisit]=useState<ArtworkVisitSnapshot>(),[timedOut,setTimedOut]=useState<number|null>(null),[requiresFreshRead,setRequiresFreshRead]=useState(false);
  const [attempts]=useState(()=>new ArtworkVisitState(expired=>{
    setVisit(expired);setTimedOut(expired.generation);markArtworkDocumentError();
  }));
  const [requestedPaths,setRequestedPaths]=useState(()=>new Map<string,number>());
  const recordRequestedPath=useCallback((href:string,generation:number)=>{
    setRequestedPaths(paths=>{
      if(paths.get(href)===generation)return paths;
      const updated=new Map(paths);
      updated.set(href,generation);
      if(updated.size>64)updated.delete(updated.keys().next().value!);
      return updated;
    });
  },[]);
  const startAttempt=useCallback((reference:string,locale:string,href:string,started?:number,fresh=false)=>{
    const next=attempts.start(reference,locale,started);
    recordRequestedPath(href,next.generation);
    setVisit(next);setTimedOut(null);setRequiresFreshRead(fresh);
    return next;
  },[attempts,recordRequestedPath]);
  const acceptsVisit=useCallback((generation:number,reference?:string,locale?:string)=>attempts.accepts(generation,reference,locale),[attempts]);
  const markVisit=useCallback((generation:number,state:"essentialReady"|"ready"|"unavailable"|"error")=>{
    const owner=attempts,accepted=owner[state](generation);
    if(!accepted)return false;
    setVisit(owner.snapshot()!);
    if(state==="ready"){markArtworkDocumentReady();setRequiresFreshRead(false);}
    else if(state==="unavailable"||state==="error")markArtworkDocumentError();
    return true;
  },[attempts]);
  const cancelAttempt=useCallback(()=>{
    const owner=attempts,current=owner.snapshot();if(current){owner.cancel(current.generation);setVisit(owner.snapshot()!);}
    cancelArtworkDocumentWatchdog();
  },[attempts]);
  const [publicAddress,setPublicAddress]=useState<import("../../lib/artworks/addresses").ArtworkAddress>();
  const notePublicAddress=useCallback((address:import("../../lib/artworks/addresses").ArtworkAddress)=>setPublicAddress(address),[]);
  const nonces=useRef(new Map<string,string>()),closingRequest=useRef(false),completingRestore=useRef<Restore|null>(null),restoringRef=useRef(restoring),pendingRef=useRef(pending),focusRestore=useRef<Restore|null>(null);
  // Restoration is owned by restoreOrigin/completeRestore; an older transition render must not overwrite it.
  useLayoutEffect(()=>{pendingRef.current=pending;},[pending]);
  const visitToken=useCallback(()=>visits.current!.token,[]);
  const rememberVisual=useCallback((scrollTop:number,provided?:string|null)=>{const token=provided===undefined?visits.current!.token:provided;if(token)visits.current!.rememberVisual(token,{scrollTop});},[]);
  const readVisual=useCallback((provided?:string|null)=>{const token=provided===undefined?visits.current!.token:provided;return token?visits.current!.visual(token)?.scrollTop:undefined;},[]);
  const rememberMobileVisual=useCallback((mobile:MobileArtworkVisualSnapshot,provided?:string|null)=>{const token=provided===undefined?visits.current!.token:provided;if(token)visits.current!.rememberVisual(token,{mobile});},[]);
  const readMobileVisual=useCallback((provided?:string|null)=>{const token=provided===undefined?visits.current!.token:provided;return token?visits.current!.visual(token)?.mobile:undefined;},[]);
  const saveCurrentVisual=useCallback(()=>{const dialog=[...container.current?.querySelectorAll<HTMLElement>("[role=dialog]")??[]].find(node=>node.checkVisibility());if(dialog)rememberVisual(dialog.scrollTop);},[rememberVisual]);
  const fallback=localizedPath(pending?.href.includes("/masterpieces/")||collection==="masterpieces"?"/masterpieces":"/artworks",pending?.locale??(dynamic?site.locale:route.locale),site.defaultLocale);
  const navigate=useCallback((request:ArtworkActivation,href:string)=>{
    // The route already resolves canonical addresses and checks public visibility.
    const commit=visits.current!.complete(request.id,href);if(!commit)return;
    const next=startAttempt(request.reference,request.locale,href,undefined,commit.action==="none");
    if(commit.action!=="none"){
      setPending({reference:request.reference,locale:request.locale,href,generation:next.generation});
      committing.current={href,from:location.pathname,token:commit.token};
      if(commit.action==="push")router.push(href,{scroll:false});else router.replace(href,{scroll:false});
    }else {setPending(null);setActivation(n=>n+1);}
  },[router,startAttempt]);
  const completeRestore=useCallback((restore:Restore)=>{
    if(committing.current||restoringRef.current!==restore||completingRestore.current===restore)return;
    completingRestore.current=restore;
    requestAnimationFrame(()=>{void(async()=>{
      if(restoringRef.current!==restore)return;
      window.scrollTo(restore.origin.scrollX,restore.origin.scrollY);
      const completed=opening?await opening.revealOrigin():true;
      if(!completed||restoringRef.current!==restore)return;
      focusRestore.current=restore;restoringRef.current=null;setRestoring(null);closingRequest.current=false;
    })();});
  },[opening]);
  useLayoutEffect(()=>{
    const restore=focusRestore.current;if(restoring||!restore)return;focusRestore.current=null;
    // React must remove the origin's inert state before focus can be restored.
    const dialog=[...container.current?.querySelectorAll<HTMLElement>("[role=dialog]")??[]].find(node=>node.checkVisibility());
    if(dialog&&restore.origin.artworkScrollTop!==undefined)dialog.scrollTop=restore.origin.artworkScrollTop;
    const focus=restore.origin.focus,anchors=focus?[...document.querySelectorAll<HTMLAnchorElement>("a[href]")].filter(a=>a.getAttribute("href")===focus.href&&a.checkVisibility()&&!a.closest("[inert]")):[];
    (anchors[focus?.index??0]??dialog?.querySelector<HTMLElement>('[role="button"]')??document.querySelector<HTMLElement>("#contenu"))?.focus({preventScroll:true});
  },[restoring]);
  const restoreOrigin=useCallback((origin:ArtworkOrigin)=>{const restore={origin};restoringRef.current=restore;setRestoring(restore);return restore;},[]);
  const close=useCallback(()=>{
    if(closingRequest.current||restoringRef.current)return;
    closingRequest.current=true;saveCurrentVisual();cancelAttempt();
    const visit=visits.current!.state,origin=visit.kind==="closed"?null:visit.visit.origin;
    const wasPending=Boolean(pendingRef.current),result=visits.current!.close(fallback);
    void(async()=>{
      if(opening&&!await opening.startClosing()){closingRequest.current=false;return;}
      setPending(null);setTimedOut(null);
      const target=origin??{href:isArtwork?fallback:location.pathname+location.search,locale:route.locale,scrollX:isArtwork?0:scrollX,scrollY:isArtwork?0:scrollY,focus:null};
      const restore=restoreOrigin(result.action==="back"?result.origin:target),commit=committing.current;
      if(commit&&commit.href!==location.pathname){
        committing.current=null;
        // Supersede a push that has not entered browser history yet; Back would leave the origin.
        if(location.pathname===commit.from){router.replace(restore.origin.href,{scroll:false});completeRestore(restore);}
        else router.back();
        return;
      }
      committing.current=null;
      if(result.action==="back")router.back();
      else if(result.action==="dismiss"){
        if(isArtwork&&wasPending)visits.current!.resume(typeof history.state?.[stateKey]==="string"?history.state[stateKey]:null,route.artworkId!,route.locale);
        completeRestore(restore);
      }else router.replace(fallback,{scroll:false});
    })();
  },[fallback,isArtwork,route.artworkId,route.locale,router,saveCurrentVisual,opening,restoreOrigin,completeRestore,cancelAttempt]);
  const changeLocale=useCallback((locale:string)=>{if(!site.locales.includes(locale))return;saveCurrentVisual();if(dynamic&&collection!=="masterpieces")dynamic.changeLocale(locale);else if(publicAddress){const request=visits.current!.changeLocale(locale),href=artworkHref({id:publicAddress.artworkId,publicAddress},locale,site.defaultLocale);navigate(request,href);}},[navigate,site.locales,site.defaultLocale,publicAddress,saveCurrentVisual,dynamic,collection]);

  const restartVisit=useCallback(()=>{
    const current=attempts.snapshot();
    const reference=current?.reference??(isArtwork?route.artworkId:undefined),locale=current?.locale??route.locale;
    if(!reference)return null;
    const target=pendingRef.current?.href??committing.current?.href??location.pathname;
    const next=startAttempt(reference,locale,target,undefined,true);
    setActivation(n=>n+1);
    return next.generation;
  },[isArtwork,route.artworkId,route.locale,startAttempt,attempts]);
  const retryVisit=useCallback(()=>{
    const previous=attempts.snapshot();
    if(!previous||previous.state!=="error")return;
    const target=pendingRef.current?.href??committing.current?.href??location.pathname;
    const generation=restartVisit();if(generation===null)return;
    opening?.begin();
    if(location.pathname===target){setPending(null);router.refresh();return;}
    // The original push may not have committed at all. Only push when still on
    // its real origin; an already committed visit is refreshed/replaced in place.
    setPending({reference:previous.reference,locale:previous.locale,href:target,generation});
    const old=committing.current,token=visits.current!.token;
    if(token)committing.current={href:target,from:old?.from??location.pathname,token};
    if(old&&location.pathname===old.from)router.push(target,{scroll:false});
    else router.replace(target,{scroll:false});
  },[restartVisit,router,opening,attempts]);
  useLayoutEffect(()=>{
    if(isArtwork){
      const commit=committing.current;
      const current=attempts.snapshot(),pathGeneration=requestedPaths.get(location.pathname);
      if(commit&&(commit.href===location.pathname||commit.from!==location.pathname)){
        // A known earlier intent may still commit a late RSC after supersession.
        // Do not bind that tree to the current generation or treat it as a redirect.
        if(pathGeneration!==undefined&&current&&pathGeneration!==current.generation)return;
        history.replaceState({...history.state,[stateKey]:commit.token},"",location.href);committing.current=null;
        if(!closingRequest.current&&commit.href!==location.pathname){
          if(current&&attempts.rebind(current.generation,route.artworkId!,route.locale)){
            const acceptedPath=location.pathname;
            queueMicrotask(()=>{
              const rebound=attempts.snapshot();
              if(rebound?.generation!==current.generation||location.pathname!==acceptedPath)return;
              recordRequestedPath(acceptedPath,current.generation);
              setVisit(rebound);
            });
          }
          // Canonical routing may replace the reference, never the original 10 s budget.
          visits.current!.resume(commit.token,route.artworkId!,route.locale);
        }
        // Retain the pending surface until the streamed route has mounted its frame.
        const expectedGeneration=current?.generation;
        if(opening?.strategy!=="simple")queueMicrotask(()=>setPending(prior=>prior?.generation===expectedGeneration?null:prior));
        else if(commit.href!==location.pathname&&expectedGeneration!==undefined){const target={reference:route.artworkId!,locale:route.locale,href:location.pathname,generation:expectedGeneration};queueMicrotask(()=>setPending(prior=>prior?.href===commit.href&&prior.generation===expectedGeneration?target:prior));}
      }else if(!closingRequest.current){
        visits.current!.resume(typeof history.state?.[stateKey]==="string"?history.state[stateKey]:null,route.artworkId!,route.locale);
        if(!current||current.reference!==route.artworkId||current.locale!==route.locale){
          const started=artworkDocumentStartedAt(),nativeTerminal=artworkDocumentNativeTerminal();
          const navigationEntry=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
          const bootstrapMissing=started===null&&document.documentElement.dataset.artworkDocument==="static"&&navigationEntry&&new URL(navigationEntry.name).pathname===location.pathname;
          // Record ownership before the browser can paint a retained document.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          if(!nativeTerminal&&!bootstrapMissing)startAttempt(route.artworkId!,route.locale,location.pathname,current?undefined:started??undefined,Boolean(current));
        }
      }
    }else if(restoringRef.current){
      const restore=restoringRef.current,url=new URL(restore.origin.href,location.origin);
      if(nonces.current.has(url.pathname+url.search)&&location.pathname===url.pathname)completeRestore(restore);
    }
    else if(visits.current!.state.kind!=="closed"&&committing.current?.from!==location.pathname){
      const result=visits.current!.close(location.pathname+location.search),returned=result.action==="back"?new URL(result.origin.href,location.origin):null;
      cancelAttempt();opening?.close();setPending(null);setTimedOut(null);committing.current=null;
      // Next can restore its tree before our pop listener. Keep the real origin in that order too.
      const origin:ArtworkOrigin=result.action==="back"&&returned?.pathname===location.pathname&&returned.search===location.search?result.origin:{href:location.pathname+location.search+location.hash,locale:route.locale,scrollX:0,scrollY:0,focus:null};
      const restore=restoreOrigin(origin);if(nonces.current.has(location.pathname+location.search))completeRestore(restore);
    }
  },[pathname,isArtwork,route.artworkId,route.locale,router,opening,restoreOrigin,completeRestore,startAttempt,cancelAttempt,attempts,requestedPaths,recordRequestedPath]);
  useLayoutEffect(()=>{
    const state=visits.current!.state;
    if(isArtwork&&state.kind!=="closed"&&state.visit.pushed&&state.visit.reference===route.artworkId&&state.visit.locale===route.locale&&history.state?.[stateKey]!==state.visit.token)history.replaceState({...history.state,[stateKey]:state.visit.token},"",location.href);
  });

  useEffect(()=>{
    const capture=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
      const target=event.target instanceof Element?event.target.closest("a[href]"):null;
      if(!(target instanceof HTMLAnchorElement)||target.hasAttribute("download")||target.target&&target.target!=="_self")return;
      const url=new URL(target.href,location.href);if(url.origin!==location.origin)return;
      const next=classifyRoute(url.pathname,policy);if(next.kind!=="artwork"&&next.kind!=="masterpiece")return;
      event.preventDefault();event.stopPropagation();
      const language=target.dataset.artworkLocale;
      if(language){if(language!==(pending?.locale??(dynamic?site.locale:route.locale)))changeLocale(language);return;}
      if(url.pathname===location.pathname)return;
      const anchors=[...document.querySelectorAll<HTMLAnchorElement>("a[href]")].filter(a=>a.href===target.href&&a.checkVisibility()&&!a.closest("[inert]"));
      const origin:ArtworkOrigin={href:location.pathname+location.search+location.hash,locale:route.locale,scrollX:scrollX,scrollY:scrollY,focus:{href:target.getAttribute("href")!,index:Math.max(0,anchors.indexOf(target))},...(isArtwork?{artworkScrollTop:target.closest<HTMLElement>("[role=dialog]")?.scrollTop??0}:{})};
      // A clickable mounted origin is already usable, even if its streamed beacon has not hydrated yet.
      nonces.current.set(location.pathname+location.search,crypto.randomUUID());
      target.focus({preventScroll:true});
      opening?.begin();navigate(visits.current!.start(next.artworkId!,next.locale,origin),url.pathname);
    };
    document.addEventListener("click",capture,true);
    return ()=>document.removeEventListener("click",capture,true);
  },[navigate,changeLocale,policy,route.locale,site.locale,isArtwork,pending?.locale,dynamic,opening]);

  useLayoutEffect(()=>{
    const ready=(event:Event)=>{
      const detail=(event as CustomEvent<{nonce:string;href:string}>).detail;if(!detail)return;
      nonces.current.set(detail.href,detail.nonce);
      const restore=restoringRef.current;if(!restore)return;
      const url=new URL(restore.origin.href,location.origin);if(detail.href!==url.pathname+url.search)return;
      completeRestore(restore);
    };
    const pop=()=>{
      const current=classifyRoute(location.pathname,policy);
      if(current.kind==="artwork"||current.kind==="masterpiece"){
        if(![...document.querySelectorAll<HTMLElement>("[role=dialog]")].some(node=>node.checkVisibility()))opening?.begin();saveCurrentVisual();
        committing.current=null;setPending(null);startAttempt(current.artworkId!,current.locale,location.pathname,undefined,true);
        visits.current!.resume(typeof history.state?.[stateKey]==="string"?history.state[stateKey]:null,current.artworkId!,current.locale);setActivation(n=>n+1);return;
      }
      cancelAttempt();setTimedOut(null);
      if(opening&&!closingRequest.current&&(opening.isOpen||visits.current!.state.kind!=="closed")){closingRequest.current=true;void opening.startClosing(true).then(completed=>{const restore=restoringRef.current;if(completed&&restore&&nonces.current.has(location.pathname+location.search))completeRestore(restore);});}
      if(visits.current!.state.kind!=="closed"){
        saveCurrentVisual();const result=visits.current!.close(localizedPath(collection==="masterpieces"?"/masterpieces":"/artworks",current.locale,site.defaultLocale));setPending(null);
        if(result.action==="back"){
          restoreOrigin(result.origin);
        }
      }
    };
    // Capture the visit before Next removes the intercepted route during browser Back.
    window.addEventListener("artwork-origin-ready",ready);window.addEventListener("popstate",pop,true);
    return ()=>{window.removeEventListener("artwork-origin-ready",ready);window.removeEventListener("popstate",pop,true);};
  },[policy,site.defaultLocale,saveCurrentVisual,opening,restoreOrigin,completeRestore,collection,startAttempt,cancelAttempt,attempts,requestedPaths,recordRequestedPath]);
  useEffect(()=>{if(!restoring)return;const timer=setTimeout(()=>window.location.replace(fallback),10000);return ()=>clearTimeout(timer);},[restoring,fallback]);
  const leaveForHeader=useCallback(()=>{cancelAttempt();setTimedOut(null);opening?.close();visits.current!.dispose();committing.current=null;setPending(null);setRestoring(null);restoringRef.current=null;pendingRef.current=null;focusRestore.current=null;closingRequest.current=false;},[opening,cancelAttempt]);
  useEffect(()=>()=>{visits.current!.dispose();attempts.dispose();},[attempts]);
  const active=isArtwork||pending!==null||restoring!==null;
  const getHeaderOriginY=useCallback(()=>{const visit=visits.current!.state;return visit.kind!=="closed"?visit.visit.origin?.scrollY:undefined;},[]);
  useEditorialSurface(active,"surface",getHeaderOriginY);
  useLayoutEffect(()=>{if(active&&background.current)return opening?.register("background",background.current);},[active,opening]);
  const frameReady=useCallback(()=>{if(opening?.strategy==="simple"){const current=attempts.snapshot();setPending(prior=>prior&&current&&prior.generation===current.generation&&attempts.accepts(current.generation)&&prior.href===location.pathname?null:prior);}},[opening,attempts]);
  const handoff=opening?.strategy==="simple"&&pending?.href===pathname;
  const pendingShell=Boolean(pending&&(!isArtwork||pending.locale!==route.locale||pending.reference!==route.artworkId));
  const expired=timedOut!==null&&visit?.generation===timedOut;
  const requestedGeneration=requestedPaths.get(pathname);
  const foreign=Boolean(pending&&isArtwork&&pending.reference!==route.artworkId&&requestedGeneration!==undefined&&requestedGeneration!==visit?.generation);
  return <ArtworkNavigationContext value={{collection:pending?.href.includes("/masterpieces/")?"masterpieces":collection,publicAddress,notePublicAddress,leaveForHeader,close,changeLocale,container,rememberVisual,readVisual,rememberMobileVisual,readMobileVisual,visitToken,activation,restoring:Boolean(restoring),frameReady,visit,acceptsVisit,markVisit,restartVisit,retryVisit,requiresFreshRead,activeReference:pending?.reference??(isArtwork?route.artworkId:undefined),activeLocale:pending?.locale??(collection==="masterpieces"?route.locale:dynamic?site.locale:route.locale)}}><div ref={container} data-artwork-slot={slot??"none"} data-artwork-route={pathname} data-artwork-visit-phase={visit?.state} data-artwork-visit-generation={visit?.generation}>
    <div ref={background} className={styles.origin} data-editorial-layout data-artwork-background inert={active||undefined} aria-hidden={active||undefined}>{!canonicalDocument&&!(isArtwork&&!intercepted)&&children}</div>
    {!expired&&!foreign&&(!pendingShell||handoff)&&isArtwork&&(!intercepted?canonical:artwork)}
    {(expired||pendingShell||foreign)&&!restoring&&<ArtworkDialogShell optimized={optimized&&collection!=="masterpieces"} transient artworkRef={pending?.reference??visit?.reference} locale={pending?.locale??visit?.locale}>
      {expired?<ArtworkRouteState status="error" retry={retryVisit} ownsRetry/>:<ArtworkRouteState/>}
    </ArtworkDialogShell>}
    <ArtworkReturnOverlay/>
  </div></ArtworkNavigationContext>;
}
