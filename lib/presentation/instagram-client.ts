import "server-only";
import {cache} from "react";
import {loadConfig,stringValue,numberValue,listValue} from "../config/env";
import {languageBusinessHeaders} from "../i18n/request-language";
import {validateInstagramCapability,validateInstagramProjection} from "./validate-instagram-response";
import {publicReadCache} from "../api/public-read-cache";
import type {PageKey,PublicPresentation} from "./types";
/** The feed carries a revocable authorization and is always read again; only its availability may be shared. */
const capabilitiesPath="/v1/public/presentation/instagram/capabilities";
export class InstagramReleaseChanged extends Error {}
export class InstagramReadError extends Error {constructor(readonly status:number){super("instagram_http_"+status);}}
export const instagramRenderEnabled=()=>loadConfig().PRESENTATION_INSTAGRAM_STRIP_RENDER_ENABLED==="true";
async function bodyJson(response:Response,max:number){
 if(response.headers.get("content-type")?.split(";")[0]!=="application/json"){await response.body?.cancel();throw new InstagramReadError(503);}
 const reader=response.body?.getReader();if(!reader)throw new InstagramReadError(503);
 try{const chunks:Uint8Array[]=[];let bytes=0;for(;;){const part=await reader.read();if(part.done)break;bytes+=part.value.byteLength;if(bytes>max)throw new InstagramReadError(503);chunks.push(part.value);}return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;}
 finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}
}
export async function instagramJson(path:string,headers:Record<string,string>={},isPreview=false,signal?:AbortSignal){
 const config=loadConfig();
 const response=await fetch(stringValue(config,"BACKEND_URL").replace(/\/$/,"")+path,{headers:{Accept:"application/json",...(isPreview?{}:await languageBusinessHeaders()),...headers},...(path===capabilitiesPath?publicReadCache:{cache:"no-store" as const}),redirect:"error",signal:signal?AbortSignal.any([signal,AbortSignal.timeout(Math.min(3000,numberValue(config,"PUBLIC_PAGE_REQUEST_TIMEOUT_MS")))]):AbortSignal.timeout(Math.min(3000,numberValue(config,"PUBLIC_PAGE_REQUEST_TIMEOUT_MS")))});
 if(!response.ok){
  if(response.status===409&&!isPreview&&path.startsWith("/v1/public/presentation/instagram?")){
   const value=await bodyJson(response,4096).catch(()=>null) as {error?:{code?:string}}|null;
   if(value?.error?.code==="instagram_release_changed")throw new InstagramReleaseChanged();
  }else await response.body?.cancel().catch(()=>undefined);
  throw new InstagramReadError(response.status);
 }
 if(response.status!==200){await response.body?.cancel().catch(()=>undefined);throw new InstagramReadError(503);}
 return bodyJson(response,524288);
}
export const instagramAvailable=cache(async()=>{
 if(!instagramRenderEnabled())return false;
 try{return validateInstagramCapability(await instagramJson(capabilitiesPath));}catch(error){if(error instanceof InstagramReadError&&error.status===404)return false;throw error;}
});
export const readPublicInstagram=cache(async(releaseId:string,pageKey:PageKey,locale:string)=>{
 const raw=await instagramJson("/v1/public/presentation/instagram?"+new URLSearchParams({releaseId,pageKey,locale}));
 return validateInstagramProjection(raw,{scope:"public",id:releaseId,pageKey,locale},listValue(loadConfig(),"PUBLIC_MEDIA_DELIVERY_ORIGINS_JSON"));
});
export async function withPublicInstagram(presentation:PublicPresentation,reload:()=>Promise<PublicPresentation>,expectedReleaseId?:string):Promise<PublicPresentation>{
 try{if(!await instagramAvailable())return presentation;return {...presentation,instagramExtension:await readPublicInstagram(presentation.releaseId,presentation.pageKey,presentation.locale)};}
 catch(error){if(error instanceof InstagramReleaseChanged&&!expectedReleaseId){try{presentation=await reload();return {...presentation,instagramExtension:await readPublicInstagram(presentation.releaseId,presentation.pageKey,presentation.locale)};}catch{/* use the newest core available, with local module fallback */}}
 console.warn("presentation_instagram_unavailable",{pageKey:presentation.pageKey,locale:presentation.locale});return {...presentation,instagramExtension:null};}
}

export async function readPublicInstagramWithSignal(releaseId:string,pageKey:PageKey,locale:string,signal:AbortSignal,revision:string){
 const raw=await instagramJson("/v1/public/presentation/instagram?"+new URLSearchParams({releaseId,pageKey,locale}),{"X-Site-Language-Contract":"1","X-Site-Language-Revision":revision},false,signal);
 return validateInstagramProjection(raw,{scope:"public",id:releaseId,pageKey,locale},listValue(loadConfig(),"PUBLIC_MEDIA_DELIVERY_ORIGINS_JSON"));
}
