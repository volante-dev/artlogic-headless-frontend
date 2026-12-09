"use client";
import {createContext,useCallback,useContext,useEffect,useLayoutEffect,useRef,useState,type ReactNode} from "react";
import type {InstagramStripExtension,InstagramStripItem} from "../../lib/presentation/instagram-types";
import {validateInstagramEnvelope,validateInstagramProjection} from "../../lib/presentation/validate-instagram-response";
import {acceptInitialPublicRefresh,acceptPublicRefresh,authorizedItems,focusReplacement,instagramNeedsRecovery} from "./feed-state";

type State={projection:InstagramStripExtension;expired:boolean;omitted:ReadonlySet<string>;retries:ReadonlyMap<string,number>;observedAt:number};
type FocusRecovery={active:HTMLElement;region:HTMLElement;occurrence:string;replacement:string|null;after:HTMLElement[];before:HTMLElement[]};
type ContextValue={projection:InstagramStripExtension;items:InstagramStripItem[];retry:(id:string)=>number;repair:(id:string)=>void;visibility:(id:string,visible:boolean)=>void};
const InstagramContext=createContext<ContextValue|null>(null);
export function useInstagramFeed(){return useContext(InstagramContext);}
export function instagramProjectionIdentity(p:InstagramStripExtension){return [p.scope,p.scope==="preview"?p.snapshotId:p.releaseId,p.pageKey,p.locale,p.feed?.revision,p.feed?.verifiedAt].join(":");}
function disabled(p:InstagramStripExtension):InstagramStripExtension{return {...p,placements:[],resolvedTeamPlacement:null,feed:null,...(p.scope==="preview"?{source:null}:{})};}
async function limitedJson(response:Response){const reader=response.body?.getReader();if(!reader)throw new Error();try{let size=0,body="";const decoder=new TextDecoder();for(;;){const chunk=await reader.read();if(chunk.done)break;size+=chunk.value.byteLength;if(size>524288)throw new Error();body+=decoder.decode(chunk.value,{stream:true});}return JSON.parse(body+decoder.decode()) as unknown;}finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}}
export function InstagramFeedProvider({projection,children,revalidate=true,initialRecovery=false,boundedInitial=false,lockLeading=false}:{projection:InstagramStripExtension;children:ReactNode;revalidate?:boolean;initialRecovery?:boolean;boundedInitial?:boolean;lockLeading?:boolean}){
 const [state,setState]=useState<State>(()=>({projection,expired:false,omitted:new Set(),retries:new Map(),observedAt:Date.now()}));
 const current=useRef(state),visible=useRef(new Set<string>()),alive=useRef(true),pending=useRef<Promise<boolean>|null>(null),request=useRef<AbortController|null>(null);
 const interval=useRef<ReturnType<typeof setTimeout>|null>(null),deadline=useRef<ReturnType<typeof setTimeout>|null>(null),repairs=useRef(new Set<string>()),repairPending=useRef(new Set<string>());
 const focusRecovery=useRef<FocusRecovery|null>(null),awaitingInitial=useRef(initialRecovery),recoveryAttempts=useRef(0);
 const recoveryNeeded=useCallback(()=>{const value=current.current;return instagramNeedsRecovery(value.projection,value.expired,value.omitted,Date.now(),awaitingInitial.current);},[]);
 const publish=useCallback((next:State)=>{
  if(!alive.current)return;next={...next,observedAt:Date.now()};
  const active=document.activeElement,region=active instanceof HTMLElement?active.closest<HTMLElement>("[data-instagram-occurrence]"):null;
  if(active instanceof HTMLElement&&region){
   const id=active.dataset.instagramPost,occurrence=region.dataset.instagramOccurrence!,surviving=next.expired?[]:authorizedItems(next.projection,next.observedAt).filter(i=>!next.omitted.has(i.id)).map(i=>i.id),samePlacement=next.projection.placements.some(p=>p.id===occurrence);
   if(!samePlacement||!surviving.length||id&&!surviving.includes(id)){
    const replacement=samePlacement&&id?focusReplacement(current.current.projection.feed?.items.map(i=>i.id)??[],surviving,id):null;
    const outside=Array.from(document.querySelectorAll<HTMLElement>("a[href],button,input,select,textarea,[tabindex]")).filter(node=>!region.contains(node)&&!node.closest("[inert],[hidden]")&&node.tabIndex>=0&&!node.hasAttribute("disabled")&&node.getClientRects().length);
    focusRecovery.current={active,region,occurrence,replacement,after:outside.filter(n=>Boolean(region.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING)),before:outside.filter(n=>Boolean(region.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_PRECEDING)).reverse()};
   }
  }
  current.current=next;setState(next);
 },[]);
 useLayoutEffect(()=>{
  const recover=focusRecovery.current;focusRecovery.current=null;if(!recover)return;
  const now=document.activeElement;
  if(now!==recover.active&&now!==document.body&&now!==document.documentElement&&!recover.region.contains(now))return;
  const region=document.querySelector<HTMLElement>('[data-instagram-occurrence="'+recover.occurrence+'"]');
  const nearby=region&&recover.replacement?region.querySelector<HTMLElement>('[data-instagram-post="'+recover.replacement+'"]'):null;
  const target=nearby??region?.querySelector<HTMLElement>("[data-instagram-control]")??[...recover.after,...recover.before].find(node=>node.isConnected&&!node.closest("[inert],[hidden]")&&node.getClientRects().length);
  if(target)target.focus({preventScroll:true});
  else {const main=document.querySelector<HTMLElement>("main");if(main){const prior=main.getAttribute("tabindex");main.tabIndex=-1;main.focus({preventScroll:true});if(prior===null)main.removeAttribute("tabindex");else main.setAttribute("tabindex",prior);}}
 },[state]);
 const checkExpiry=useCallback(()=>{
  const value=current.current,until=value.projection.feed?.validUntil;
  if(until&&Date.parse(until)<=Date.now()&&!value.expired)publish({...value,expired:true});
 },[publish]);
 const refresh=useCallback(async():Promise<boolean>=>{
  if(!revalidate||!alive.current||!current.current.projection.placements.length&&!awaitingInitial.current)return false;
  if(pending.current)return pending.current;
  const original=current.current.projection,controller=new AbortController();request.current=controller;
  const work=(async()=>{
   try{
    const isPublic=original.scope==="public",id=isPublic?original.releaseId:original.snapshotId,query=new URLSearchParams({pageKey:original.pageKey,locale:original.locale,[isPublic?"releaseId":"snapshotId"]:id});
    const response=await fetch("/api/presentation/instagram"+(isPublic?"":"/preview")+"?"+query,{cache:"no-store",credentials:isPublic?"omit":"same-origin",redirect:"error",headers:{Accept:"application/json"},signal:AbortSignal.any([controller.signal,AbortSignal.timeout(10000)])});
    if(!alive.current||controller.signal.aborted){await response.body?.cancel().catch(()=>undefined);return false;}
    if(!response.ok){await response.body?.cancel().catch(()=>undefined);if([400,401,403,404,409].includes(response.status)){awaitingInitial.current=false;publish({...current.current,projection:disabled(current.current.projection),expired:true});}else checkExpiry();return false;}
    const raw=await limitedJson(response);if(!alive.current||controller.signal.aborted)return false;
    const candidate=original.scope==="public"?validateInstagramEnvelope(raw,{scope:"public",id:original.releaseId,pageKey:original.pageKey,locale:original.locale}):validateInstagramProjection(raw,{scope:"preview",id:original.snapshotId,pageKey:original.pageKey,locale:original.locale});
    let next=original.scope==="public"&&candidate.scope==="public"?
    ((boundedInitial||lockLeading)&&candidate.releaseId!==original.releaseId?null:awaitingInitial.current&&!boundedInitial?acceptInitialPublicRefresh(original,candidate):acceptPublicRefresh(original,candidate)):candidate;
    // A deferred secondary feed may appear only at slots the visitor has not passed.
    // The exact release/placement intersection above still prevents a changed publication.
    if(next&&boundedInitial&&!authorizedItems(original,Date.now()).length){
      const remaining=next.placements.filter(p=>{
        const marker=document.querySelector<HTMLElement>('[data-home-instagram-pending="'+p.id+'"]');
        return Boolean(marker&&marker.getBoundingClientRect().top>=0);
      });
      // Moving an existing team slot after the visitor has scrolled is not a safe late insertion.
      if(next.resolvedTeamPlacement&&window.scrollY>0)next=disabled(next);
      else next={...next,placements:remaining,resolvedTeamPlacement:remaining.length?next.resolvedTeamPlacement:null,feed:remaining.length?next.feed:null};
    }
    if(next&&lockLeading&&!authorizedItems(original,Date.now()).length)next=disabled(next);
    const recovering=recoveryNeeded();awaitingInitial.current=false;
    if(!next){publish({...current.current,projection:disabled(current.current.projection),expired:true});return false;}
    const prior=current.current,sameEpoch=prior.projection.feed?.sourceEpoch===next.feed?.sourceEpoch;
    const freshImages=recovering&&prior.omitted.size>0&&authorizedItems(next,Date.now()).some(item=>item.image.variants.some(v=>!prior.projection.feed?.items.find(i=>i.id===item.id)?.image.variants.some(old=>old.url===v.url)));
    const resetImages=!sameEpoch||freshImages;
    if(resetImages)repairs.current.clear();
    if(!recovering&&authorizedItems(next,Date.now()).length)recoveryAttempts.current=0;
    publish({projection:next,expired:Boolean(next.feed?.validUntil&&Date.parse(next.feed.validUntil)<=Date.now()),omitted:resetImages?new Set():prior.omitted,retries:resetImages?new Map():prior.retries,observedAt:Date.now()});
    return true;
   }catch{checkExpiry();return false;}
  })();pending.current=work;
  try{return await work;}finally{if(pending.current===work)pending.current=null;if(request.current===controller)request.current=null;}
 },[publish,checkExpiry,revalidate,recoveryNeeded,boundedInitial,lockLeading]);
 const schedule=useCallback(function scheduleTimer(){
  if(interval.current)clearTimeout(interval.current);interval.current=null;
  if(!revalidate||!alive.current||document.hidden)return;
  const recovering=recoveryNeeded(),delays=[500,1500,4000,10000];
  if(recovering){if(recoveryAttempts.current>=(boundedInitial&&awaitingInitial.current?2:delays.length))return;}
  else if(!visible.current.size||!current.current.projection.placements.length)return;
  interval.current=setTimeout(async()=>{if(recovering)recoveryAttempts.current++;await refresh();if(alive.current)scheduleTimer();},recovering?delays[recoveryAttempts.current]:60000);
 },[refresh,revalidate,recoveryNeeded,boundedInitial]);
 const visibility=useCallback((id:string,value:boolean)=>{
  const before=visible.current.size;if(value)visible.current.add(id);else visible.current.delete(id);
  if(!before&&visible.current.size){checkExpiry();void refreshIfExpired();}
  if(Boolean(before)!==Boolean(visible.current.size))schedule();
  async function refreshIfExpired(){if(current.current.expired){await refresh();schedule();}}
 },[checkExpiry,refresh,schedule]);
 useEffect(()=>{
  alive.current=true;
  let wasHidden=document.hidden;
  const handle=(event:Event)=>{if(event.type==="pageshow"&&!(event as PageTransitionEvent).persisted)return;checkExpiry();if(wasHidden&&!document.hidden&&!boundedInitial)recoveryAttempts.current=0;wasHidden=document.hidden;if(!document.hidden&&(visible.current.size||recoveryNeeded())){if(recoveryNeeded())schedule();else void refresh().finally(schedule);}else schedule();};
  document.addEventListener("visibilitychange",handle);window.addEventListener("pageshow",handle);
  schedule();
  return()=>{alive.current=false;request.current?.abort();request.current=null;pending.current=null;if(interval.current)clearTimeout(interval.current);if(deadline.current)clearTimeout(deadline.current);document.removeEventListener("visibilitychange",handle);window.removeEventListener("pageshow",handle);};
 },[checkExpiry,refresh,schedule,recoveryNeeded,boundedInitial]);
 useEffect(()=>{schedule();},[state.projection,state.expired,state.omitted,schedule]);
 useEffect(()=>{
  if(deadline.current)clearTimeout(deadline.current);
  const until=state.projection.feed?.validUntil;if(until&&!state.expired)deadline.current=setTimeout(checkExpiry,Math.max(0,Date.parse(until)-Date.now()));
  return()=>{if(deadline.current)clearTimeout(deadline.current);};
 },[state.projection.feed?.validUntil,state.expired,checkExpiry]);
 const repair=useCallback((id:string)=>{
  const omit=()=>{const prior=current.current;publish({...prior,omitted:new Set([...prior.omitted,id])});};
  if(repairPending.current.has(id))return;
  if(repairs.current.has(id)){omit();return;}
  repairs.current.add(id);repairPending.current.add(id);
  void refresh().then(ok=>{repairPending.current.delete(id);if(!alive.current)return;if(!ok||!current.current.projection.feed?.items.some(item=>item.id===id)){omit();return;}const prior=current.current;publish({...prior,retries:new Map(prior.retries).set(id,(prior.retries.get(id)??0)+1)});});
 },[publish,refresh]);
 const items=state.expired?[]:authorizedItems(state.projection,state.observedAt).filter(item=>!state.omitted.has(item.id));
 return <InstagramContext.Provider value={{projection:state.projection,items,retry:id=>state.retries.get(id)??0,repair,visibility}}>{children}</InstagramContext.Provider>;
}
