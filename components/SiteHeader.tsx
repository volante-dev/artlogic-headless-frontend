"use client";
import {hasRuntimeModule} from "@/lib/i18n/site-messages";
import {freezeMenuAppearance,type HeaderAppearance} from "../lib/header/glass-presentation";
import {useHeaderScrollReveal} from "./header/useHeaderScrollReveal";
import {useHeaderNavigation} from "./header/HeaderNavigationProvider";
import {useEditorialRuntime} from "./editorial/immersive/EditorialInteractionProvider";
import {useHeaderMenuMotion} from "./header/useHeaderMenuMotion";
import type {NavigationProjection} from "../lib/navigation/types";
import type {PublicPresentation} from "../lib/presentation/types";
import{useEditorialSurface}from"./editorial/immersive/EditorialInteractionProvider";
import {Suspense,useEffect,useLayoutEffect,useRef,useState,useSyncExternalStore,type CSSProperties} from "react";
import {MasterpiecesHeaderBoundary} from "./header/MasterpiecesHeaderBoundary";
import {HeaderCommerceBoundary} from "./header/HeaderCommerceBoundary";
import type {HeaderCommerceAvailability} from "../lib/header/navigation-state";
import {HeaderLink} from "./header/HeaderLink";
import type {SiteMessages} from "@/lib/i18n/site-messages";
import {localizedPath,type Section} from "@/lib/i18n/routes";
import styles from "./SiteHeader.module.css";
import {useSiteContent} from "./SiteContentProvider";
import {useSiteLocale} from "./SiteLocaleBoundary";
const compactQuery="(max-width:1099px)";
const subscribeCompact=(notify:()=>void)=>{const query=matchMedia(compactQuery);query.addEventListener("change",notify);return ()=>query.removeEventListener("change",notify);};
const readCompact=()=>matchMedia(compactQuery).matches;
export interface SiteHeaderProps{masterpieces?:Promise<{href:string;label:string}|null>;masterpiecesActive?:boolean;commerce?:Promise<HeaderCommerceAvailability>;storeHref?:string;storeActive?:boolean;navigation?:NavigationProjection;languageCount?:number;galeristNavigation?:PublicPresentation["galeristNavigation"];galeristActive?:boolean;siteName:string;locale:string;defaultLocale:string;messages:SiteMessages;section:Section|null;languageControl?:React.ReactNode;logo?:React.ReactNode;whiteLogo?:React.ReactNode;immersive?:boolean}
export function SiteHeader({masterpieces,masterpiecesActive=false,commerce,storeHref,storeActive=false,navigation,languageCount=2,galeristActive=false,siteName,locale:initialLocale,defaultLocale,messages:initialMessages,section,languageControl,logo,whiteLogo,immersive=false}:SiteHeaderProps){
  const site=useSiteContent(),dynamic=useSiteLocale(),locale=dynamic?site.locale:initialLocale,messages=dynamic?site.messages:initialMessages;
  const menu=dynamic?.translation?.navigation??navigation,links=menu?.items??[],hasCompactContent=links.length>0||Boolean(storeHref||commerce||masterpieces)||languageCount>1;
  const compact=useSyncExternalStore(subscribeCompact,readCompact,()=>false);
  const [phase,setPhase]=useState<"closed"|"open"|"closing">("closed");
  const [menuAppearance,setMenuAppearance]=useState<HeaderAppearance|null>(null);
  const header=useRef<HTMLElement>(null),frame=useRef<HTMLDivElement>(null),button=useRef<HTMLButtonElement>(null),controls=useRef<HTMLDivElement>(null),origin=useRef<HTMLDivElement>(null);
  const routeNavigation=useHeaderNavigation(),{store}=useEditorialRuntime();
  const identity=(routeNavigation?.snapshot.hrefKey??section??"home")+":"+locale;
  const reveal=useHeaderScrollReveal(header,origin,frame,{immersive,menuPhase:compact?phase:"closed",identity,busy:Boolean(dynamic?.pending||routeNavigation&&routeNavigation.status!=="ready"),store});
  useHeaderMenuMotion(header,compact,phase,finishClose);
  const afterClose=useRef<(()=>void)|null>(null);
  const active=hasCompactContent&&compact&&phase!=="closed",open=hasCompactContent&&compact&&phase==="open";
  const [previousCompact,setPreviousCompact]=useState(compact);
  const [previousIdentity,setPreviousIdentity]=useState(identity);
  if(previousCompact!==compact||previousIdentity!==identity){setPreviousCompact(compact);setPreviousIdentity(identity);setPhase("closed");setMenuAppearance(null);}
  useLayoutEffect(()=>{afterClose.current=null;},[compact,identity]);
 useEditorialSurface(active,"header-menu");
  function finishClose(){setPhase("closed");setMenuAppearance(null);const next=afterClose.current;afterClose.current=null;next?.();}
  function close(next?:()=>void){
    afterClose.current=next??null;
    setPhase("closing");button.current?.focus({preventScroll:true});

  }
  function toggle(){
    if(open){close();return;}
    const effective=reveal.settleForMenu();setMenuAppearance(freezeMenuAppearance(menuAppearance,effective));afterClose.current=null;button.current?.focus({preventScroll:true});setPhase("open");
  }
  function navigate(){
    afterClose.current=null;setPhase("closed");setMenuAppearance(null);button.current?.focus({preventScroll:true});
  }
  useEffect(()=>{
    const query=matchMedia(compactQuery);let focused:EventTarget|null=document.activeElement;
    const track=(event:FocusEvent)=>{focused=event.target;};
    const reset=()=>{
      afterClose.current=null;setPhase("closed");setMenuAppearance(null);
      if(query.matches&&focused instanceof Node&&controls.current?.contains(focused))button.current?.focus();
      else if(!query.matches&&focused===button.current)controls.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    };
    document.addEventListener("focusin",track);query.addEventListener("change",reset);
    return ()=>{document.removeEventListener("focusin",track);query.removeEventListener("change",reset);};
  },[]);
  useEffect(()=>{
    if(!active)return;
    const root=document.documentElement,body=document.body,overflow=root.style.overflow,bodyOverflow=body.style.overflow;
    const background=[...(header.current?.closest("[data-artwork-route]")??document).querySelectorAll<HTMLElement>("main,footer")].map(node=>({node,inert:node.inert}));
    root.style.overflow="hidden";body.style.overflow="hidden";for(const {node}of background)node.inert=true;
    return ()=>{root.style.overflow=overflow;body.style.overflow=bodyOverflow;for(const {node,inert}of background)node.inert=node.id==="contenu"&&node.hasAttribute("data-header-state")?node.getAttribute("data-header-state")!=="ready":inert;};
  },[active]);
  const storeEntry=hasRuntimeModule(messages,locale,'store')?<li data-menu-content style={{'--menu-item':links.length} as CSSProperties}><HeaderLink href={storeHref??localizedPath('/store',locale,defaultLocale)} onAccepted={navigate} aria-current={storeActive?'page':undefined}>{messages['commerce.store']}</HeaderLink></li>:null;
  return <><a className="skip" href="#contenu">{messages["header.skipToContent"]}</a><div ref={origin} className={styles.scrollOrigin} data-header-scroll-origin aria-hidden="true"/><header ref={header} className={`${styles.header} ${immersive?styles.immersive:""}`} data-menu-state={compact?phase:"closed"} data-header-menu-appearance={active?menuAppearance??undefined:undefined} data-header-appearance={immersive?"immersive":"standard"} onKeyDown={event=>{
    if(!active)return;
    if(event.key==="Escape"){event.preventDefault();close();}
    if(event.key==="Tab"){
      const targets=[...frame.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')??[]].filter(node=>node.checkVisibility()&&!node.closest("[inert]"));
      const index=targets.indexOf(document.activeElement as HTMLElement);
      if(targets.length){event.preventDefault();targets[(index+(event.shiftKey?-1:1)+targets.length)%targets.length]?.focus();}
    }
  }}>
    <div className={styles.glass} aria-hidden="true">
      {[3,8,16,24].map(radius=><span key={radius} className={styles.glassLayer} data-header-glass-layer={radius} aria-hidden="true"/>)}
      <span className={styles.glassTint} data-header-glass-tint aria-hidden="true"/>
    </div>
    <div ref={frame} className={styles.frame} role={active?"dialog":undefined} aria-modal={active?true:undefined} aria-label={active?messages["header.navigationLabel"]:undefined}>
      <div className={styles.menuScrim} data-menu-scrim aria-hidden="true"/>
      <div className={styles.menuSurface} data-menu-surface aria-hidden="true"><div className={styles.menuFill} data-menu-fill/>{["top","bottom","left","right"].map(edge=><span key={edge} className={styles.menuEdge} data-menu-edge={edge}/>)}</div>
      <HeaderLink href={menu?.scope==="preview"?"/preview/render/"+locale:localizedPath("/",locale,defaultLocale)} className={styles.home} data-header-reveal-content onAccepted={navigate} aria-label={messages["header.homeLabel"]+" — "+siteName}><span className={styles.logoStack} aria-hidden="true"><span className={styles.logoVariant} data-logo-tone="dark" data-logo-shared={!whiteLogo||undefined}>{logo??siteName}</span>{whiteLogo&&<span className={styles.logoVariant} data-logo-tone="light">{whiteLogo}</span>}</span></HeaderLink>
      {hasCompactContent&&<button ref={button} type="button" className={styles.toggle} data-header-reveal-content aria-label={messages[open?"header.closeMenu":"header.openMenu"]} aria-expanded={open} aria-controls="site-navigation" onClick={toggle}>
        <span className={styles.menuIcon} data-menu-icon aria-hidden="true"><span/><span/></span>
      </button>}
      <div ref={controls} id="site-navigation" className={styles.controls} data-header-reveal-content inert={compact&&!open||undefined} aria-hidden={compact&&!open||undefined}>
        {(links.length>0||storeHref||commerce||masterpieces)&&<nav aria-label={messages["header.navigationLabel"]}><ul className={styles.links}>{links.map((item,index)=><li key={item.pageKey} data-menu-content style={{"--menu-item":index} as CSSProperties}><HeaderLink href={item.href} onAccepted={navigate} aria-current={(item.pageKey==="masterpieces"?masterpiecesActive:item.pageKey==="galerist"?galeristActive:section===item.pageKey)?"page":undefined}>{item.pageKey==="galerist"||item.pageKey==="masterpieces"?item.name:messages[`nav.${item.pageKey}`]}</HeaderLink></li>)}{masterpieces&&<Suspense fallback={null}><MasterpiecesHeaderBoundary link={masterpieces} render={link=><li data-menu-content><HeaderLink href={link.href} onAccepted={navigate} aria-current={masterpiecesActive?"page":undefined}>{link.label}</HeaderLink></li>}/></Suspense>}{commerce?<Suspense fallback={null}><HeaderCommerceBoundary availability={commerce} render={value=>value.storeAvailable?storeEntry:null}/></Suspense>:storeHref&&storeEntry}</ul></nav>}
        <div className={styles.languageSlot} data-menu-content onClick={event=>{if(open&&(event.target as Element).closest("a"))close();}}>{languageControl}</div>
      </div>
    </div>
  </header></>;
}
