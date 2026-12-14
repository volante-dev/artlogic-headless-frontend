import "server-only";
import {readTeam,teamAvailable,TeamReleaseChanged} from "./team-client";
import {instagramAvailable,readPublicInstagram,InstagramReleaseChanged} from "./instagram-client";
import type {PublicPresentation} from "./types";
import type {TeamExtension} from "./team-types";
import type {InstagramStripExtension} from "./instagram-types";

type Availability = "available" | "disabled" | "unavailable";
type ExtensionRead<T> = {state:"ready";value:T} | {state:"disabled"|"unavailable"|"release_changed"};

async function availability(check:()=>Promise<boolean>):Promise<Availability>{
 try{return await check()?"available":"disabled";}catch{return "unavailable";}
}
async function readExtension<T>(available:Promise<Availability>,read:()=>Promise<T>,changed:(error:unknown)=>boolean):Promise<ExtensionRead<T>>{
 const status=await available;
 if(status!=="available")return {state:status};
 try{return {state:"ready",value:await read()};}
 catch(error){return {state:changed(error)?"release_changed":"unavailable"};}
}
function projection<T>(read:ExtensionRead<T>,module:string,presentation:PublicPresentation):T|null|undefined{
 if(read.state==="ready")return read.value;
 if(read.state==="disabled")return undefined;
 console.warn("presentation_"+module+"_unavailable",{pageKey:presentation.pageKey,locale:presentation.locale});
 return null;
}

/** The base and capability checks are independent; both sidecars only depend
 * on the base's release. Never mix different publication revisions, even if
 * one sidecar reports a release change while the other succeeds. */
export async function loadPresentationWithExtensions(load:()=>Promise<PublicPresentation>,options:{instagram:boolean;expectedReleaseId?:string;onBase?:(presentation:PublicPresentation)=>void;signal?:AbortSignal}){
 const base=load(),team=availability(teamAvailable),instagram=options.instagram?availability(instagramAvailable):Promise.resolve<Availability>("disabled");
 const reads=(p:PublicPresentation):Promise<[ExtensionRead<TeamExtension>,ExtensionRead<InstagramStripExtension>]>=>
  Promise.all([
   readExtension(team,()=>readTeam(p),error=>error instanceof TeamReleaseChanged),
   readExtension(instagram,()=>readPublicInstagram(p.releaseId,p.pageKey,p.locale),error=>error instanceof InstagramReleaseChanged)
  ]);
 let presentation=await base;
 options.onBase?.(presentation);
 let results=await (options.signal?abortable(reads(presentation),options.signal):reads(presentation));
 if(!options.expectedReleaseId&&results.some(result=>result.state==="release_changed")){
  try{
   const fresh=await load();
   options.onBase?.(fresh);
   // Both projections must be re-read against the same newly resolved release.
   results=await reads(fresh);
   presentation=fresh;
  }catch{/* Preserve the original coherent base and degrade the failed sidecar locally. */}
 }
 const teamExtension=projection(results[0],"team",presentation),instagramExtension=projection(results[1],"instagram",presentation);
 return {...presentation,...(teamExtension!==undefined?{teamExtension}:{}),...(instagramExtension!==undefined?{instagramExtension}:{})};
}

function abortable<T>(work:Promise<T>,signal:AbortSignal):Promise<T>{
 return new Promise((resolve,reject)=>{
  const abort=()=>reject(signal.reason);
  if(signal.aborted)abort();else signal.addEventListener("abort",abort,{once:true});
  void work.then(resolve,reject).finally(()=>signal.removeEventListener("abort",abort));
 });
}
