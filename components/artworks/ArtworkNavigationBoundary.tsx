"use client";
import {artworkHref} from '../../lib/artworks/artwork-href';
import{useEditorialSurface}from"../editorial/immersive/EditorialInteractionProvider";
import {useRef,useState,useEffect,useLayoutEffect,useCallback,useMemo,type ReactNode} from "react";
import {useRouter,usePathname,useSelectedLayoutSegments} from "next/navigation";
import {ArtworkVisits,type ArtworkOrigin,type ArtworkActivation} from "../../lib/artworks/navigation";
import {classifyRoute,localizedPath} from "../../lib/i18n/routes";
import {useSiteContent} from "../SiteContentProvider";
import {ArtworkNavigationContext} from "./ArtworkNavigationContext";
import {ArtworkDialogShell} from "./ArtworkDialogShell";
import {ArtworkReturnOverlay} from "./ArtworkReturnOverlay";
import styles from "./ArtworkDialogShell.module.css";
import {ArtworkRouteState} from "./ArtworkRouteState";
import type {MobileArtworkVisualSnapshot} from "../../lib/artworks/interaction";
import {useArtworkOpening} from "./ArtworkOpeningBoundary";
import {useSiteLocale} from "../SiteLocaleBoundary";

const stateKey="artlogicArtworkVisit";
type Pending={reference:string;locale:string;href:string};
type Restore={origin:ArtworkOrigin};
export function ArtworkNavigationBoundary({children,artwork,canonical}:{children:ReactNode;artwork:ReactNode;canonical:ReactNode}){
  const opening=useArtworkOpening(),site=useSiteContent(),dynamic=useSiteLocale(),router=useRouter(),pathname=usePathname(),segments=useSelectedLayoutSegments("artwork"),canonicalSegments=useSelectedLayoutSegments(),slot=segments.join("|");
  const policy=useMemo(()=>({defaultLocale:site.defaultLocale,locales:site.locales.map(code=>({code,label:code}))}),[site.defaultLocale,site.locales]);
  const route=classifyRoute(pathname,policy),isArtwork=route.kind==="artwork"||route.kind==="masterpiece",collection=route.kind==="masterpiece"?"masterpieces":"artworks",intercepted=segments.some(segment=>segment==="(.)artworks"||segment==="artworks"||segment==="(.)masterpieces"||segment==="masterpieces");
  // A direct document retained by Next must never become the background of an intercepted document.
  const canonicalDocument=canonicalSegments.some((segment,index)=>(segment==="artworks"||segment==="masterpieces")&&Boolean(canonicalSegments[index+1]));
  const visits=useRef<ArtworkVisits|null>(null);if(visits.current===null){visits.current=new ArtworkVisits();}
  const background=useRef<HTMLDivElement>(null),container=useRef<HTMLDivElement>(null),committing=useRef<{href:string;from:string;token:string}|null>(null);
  const [pending,setPending]=useState<Pending|null>(null),[restoring,setRestoring]=useState<Restore|null>(null),[activation,setActivation]=useState(0);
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
    if(commit.action!=="none"){
      setPending({reference:request.reference,locale:request.locale,href});
      committing.current={href,from:location.pathname,token:commit.token};
      if(commit.action==="push")router.push(href,{scroll:false});else router.replace(href,{scroll:false});
    }else setPending(null);
  },[router]);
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
    closingRequest.current=true;saveCurrentVisual();
    const visit=visits.current!.state,origin=visit.kind==="closed"?null:visit.visit.origin;
    const wasPending=Boolean(pendingRef.current),result=visits.current!.close(fallback);
    void(async()=>{
      if(opening&&!await opening.startClosing()){closingRequest.current=false;return;}
      setPending(null);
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
  },[fallback,isArtwork,route.artworkId,route.locale,router,saveCurrentVisual,opening,restoreOrigin,completeRestore]);
  const changeLocale=useCallback((locale:string)=>{if(!site.locales.includes(locale))return;saveCurrentVisual();if(dynamic&&collection!=="masterpieces")dynamic.changeLocale(locale);else if(publicAddress){const request=visits.current!.changeLocale(locale),href=artworkHref({id:publicAddress.artworkId,publicAddress},locale,site.defaultLocale);navigate(request,href);}},[navigate,site.locales,site.defaultLocale,publicAddress,saveCurrentVisual,dynamic,collection]);

  useLayoutEffect(()=>{
    if(isArtwork){
      const commit=committing.current;
      if(commit&&(commit.href===location.pathname||commit.from!==location.pathname)){
        history.replaceState({...history.state,[stateKey]:commit.token},"",location.href);committing.current=null;
        // A legacy URL may have redirected; retain the trusted origin under its canonical reference.
        if(!closingRequest.current&&commit.href!==location.pathname)visits.current!.resume(commit.token,route.artworkId!,route.locale);
        // Retain the pending surface until the streamed route has mounted its frame.
        if(opening?.strategy!=="simple")queueMicrotask(()=>setPending(null));
        else if(commit.href!==location.pathname){const target={reference:route.artworkId!,locale:route.locale,href:location.pathname};queueMicrotask(()=>setPending(current=>current?.href===commit.href?target:current));}
      }else if(!closingRequest.current)visits.current!.resume(typeof history.state?.[stateKey]==="string"?history.state[stateKey]:null,route.artworkId!,route.locale);
    }else if(restoringRef.current){
      const restore=restoringRef.current,url=new URL(restore.origin.href,location.origin);
      if(nonces.current.has(url.pathname+url.search)&&location.pathname===url.pathname)completeRestore(restore);
    }
    else if(visits.current!.state.kind!=="closed"){
      const result=visits.current!.close(location.pathname+location.search),returned=result.action==="back"?new URL(result.origin.href,location.origin):null;
      opening?.close();setPending(null);committing.current=null;
      // Next can restore its tree before our pop listener. Keep the real origin in that order too.
      const origin:ArtworkOrigin=result.action==="back"&&returned?.pathname===location.pathname&&returned.search===location.search?result.origin:{href:location.pathname+location.search+location.hash,locale:route.locale,scrollX:0,scrollY:0,focus:null};
      const restore=restoreOrigin(origin);if(nonces.current.has(location.pathname+location.search))completeRestore(restore);
    }
  },[pathname,isArtwork,route.artworkId,route.locale,router,opening,restoreOrigin,completeRestore]);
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
        if(![...document.querySelectorAll<HTMLElement>("[role=dialog]")].some(node=>node.checkVisibility()))opening?.begin();saveCurrentVisual();visits.current!.resume(typeof history.state?.[stateKey]==="string"?history.state[stateKey]:null,current.artworkId!,current.locale);setActivation(n=>n+1);return;
      }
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
  },[policy,site.defaultLocale,saveCurrentVisual,opening,restoreOrigin,completeRestore,collection]);
  useEffect(()=>{if(!restoring)return;const timer=setTimeout(()=>window.location.replace(fallback),10000);return ()=>clearTimeout(timer);},[restoring,fallback]);
  const leaveForHeader=useCallback(()=>{opening?.close();visits.current!.dispose();committing.current=null;setPending(null);setRestoring(null);restoringRef.current=null;pendingRef.current=null;focusRestore.current=null;closingRequest.current=false;},[opening]);
  useEffect(()=>()=>visits.current!.dispose(),[]);
  const active=isArtwork||pending!==null||restoring!==null;
  const getHeaderOriginY=useCallback(()=>{const visit=visits.current!.state;return visit.kind!=="closed"?visit.visit.origin?.scrollY:undefined;},[]);
  useEditorialSurface(active,"surface",getHeaderOriginY);
  useLayoutEffect(()=>{if(active&&background.current)return opening?.register("background",background.current);},[active,opening]);
  const frameReady=useCallback(()=>{if(opening?.strategy==="simple"){setPending(null);}},[opening]);
  const handoff=opening?.strategy==="simple"&&pending?.href===pathname;
  const pendingShell=Boolean(pending&&(!isArtwork||pending.locale!==route.locale||pending.reference!==route.artworkId));
  return <ArtworkNavigationContext value={{collection:pending?.href.includes("/masterpieces/")?"masterpieces":collection,publicAddress,notePublicAddress,leaveForHeader,close,changeLocale,container,rememberVisual,readVisual,rememberMobileVisual,readMobileVisual,visitToken,activation,restoring:Boolean(restoring),frameReady,activeReference:pending?.reference??(isArtwork?route.artworkId:undefined),activeLocale:pending?.locale??(collection==="masterpieces"?route.locale:dynamic?site.locale:route.locale)}}><div ref={container} data-artwork-slot={slot??"none"} data-artwork-route={pathname}>
    <div ref={background} className={styles.origin} data-editorial-layout data-artwork-background inert={active||undefined} aria-hidden={active||undefined}>{!canonicalDocument&&!(isArtwork&&!intercepted)&&children}</div>
    {(!pendingShell||handoff)&&isArtwork&&(!intercepted?canonical:artwork)}
    {pendingShell&&!restoring&&<ArtworkDialogShell transient artworkRef={pending?.reference} locale={pending?.locale}>
      <ArtworkRouteState/>
    </ArtworkDialogShell>}
    <ArtworkReturnOverlay/>
  </div></ArtworkNavigationContext>;
}
