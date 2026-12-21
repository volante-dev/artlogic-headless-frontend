import {publicReadCache} from '../api/public-read-cache';
import {splitArtworkAddresses,attachArtworkAddresses} from '../artworks/addresses';
import {languageBusinessHeaders} from '../i18n/request-language';
import {loadPresentationWithExtensions} from "./public-extensions";
import "server-only";
import {diagnosticId,failureKind,presentationReadLog,type PresentationReadEvent} from "./diagnostics";
import {loadConfig,stringValue,numberValue} from "../config/env";
import {PublicApiError,responseConflictCode} from "../api/client";
import {pageKeys,type PageKey,type PublicPresentation} from "./types";
import {validatePresentationAddress,validatePublicPresentation} from "./validate-response";

export async function getPublicBasePresentation(pageKey:PageKey,locale:string,expectedReleaseId?:string,renderId?:string,addresses=true,location=true,signal?:AbortSignal){
  const config=loadConfig();
  if(!pageKeys.includes(pageKey)||!/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/.test(locale)||locale.length>35)throw new PublicApiError(400,"invalid_request");
  const query=new URLSearchParams({pageKey,locale});if(expectedReleaseId)query.set("expectedReleaseId",expectedReleaseId);
  return presentationJson("presentation",query,locale,raw=>validatePublicPresentation(raw,{profileId:stringValue(config,"SITE_PROFILE"),pageKey,locale}),pageKey,renderId,addresses,location,signal);
}

export async function getPublicPresentation(pageKey:PageKey,locale:string,expectedReleaseId?:string,renderId?:string,addresses=true,location=true,instagram=true,onBase?:(presentation:PublicPresentation)=>void,signal?:AbortSignal){
 return loadPresentationWithExtensions(()=>getPublicBasePresentation(pageKey,locale,expectedReleaseId,renderId,addresses,location,signal),{instagram,expectedReleaseId,onBase,signal});
}

export async function getPublicGaleristPresentation(locale:string,releaseId:string,canonicalPath:string,renderId?:string,onBase?:(presentation:PublicPresentation)=>void){
 try{
  const presentation=await getPublicPresentation('galerist',locale,releaseId,renderId,true,true,true,onBase);
  if(presentation.releaseId!==releaseId||presentation.pageIdentity?.canonicalPath!==canonicalPath)throw new Error('presentation_release_changed');
  return presentation;
 }catch(error){
  if(!(error instanceof PublicApiError)||error.code!=='presentation_release_changed')throw error;
  // The address response already contains the validated base of the new release.
  const slug=decodeURIComponent(canonicalPath.split('/').at(-1)!);
  const address=await getPresentationAddress(slug,locale);
  if(address.kind!=='canonical'||address.canonicalPath!==canonicalPath)throw error;
  return loadPresentationWithExtensions(async()=>address.presentation,{instagram:true,expectedReleaseId:address.releaseId,onBase});
 }
}

async function presentationJson<T>(operation:'presentation'|'page-address',query:URLSearchParams,locale:string,validate:(raw:unknown)=>T,pageKey?:string,renderId?:string,addresses=true,location=true,signal?:AbortSignal):Promise<T>{
 const config=loadConfig(),readId=crypto.randomUUID(),timeoutMs=numberValue(config,"PUBLIC_PAGE_REQUEST_TIMEOUT_MS"),started=performance.now();
 const base={readId,operation,timeoutMs,pageKey,locale,renderId:diagnosticId(renderId)};
 const log=(phase:PresentationReadEvent['phase'],extra:Partial<PresentationReadEvent>={})=>presentationReadLog({...base,phase,durationMs:performance.now()-started,...extra});
 const artworkAddresses=addresses;
 const languageHeaders=await languageBusinessHeaders().catch(()=>{throw new PublicApiError(503,'language_policy_unavailable');});
 log('start');
 let response:Response;
 try{response=await fetch(stringValue(config,"BACKEND_URL").replace(/\/$/,"")+"/v1/public/presentation"+(operation==='page-address'?"/page-address":"")+"?"+query,{headers:{...languageHeaders,...(location?{"X-Footer-Location-Contract":"1"}:{}),...(artworkAddresses?{"X-Artwork-Address-Contract":"1"}:{}),Accept:"application/json","X-Page-SEO-Contract":"1","X-Presentation-Read-Id":readId,"X-Presentation-Animated-Webp":"1","X-Section-Image-Visibility-Contract":"1"},...publicReadCache,redirect:"error",signal:signal?AbortSignal.any([signal,AbortSignal.timeout(timeoutMs)]):AbortSignal.timeout(timeoutMs)});}
 catch(error){log('fetch',failureKind(error));throw new PublicApiError(503,"presentation_unavailable");}
 const headersMs=performance.now()-started;
 const upstream={headersMs,apiDataCache:diagnosticId(response.headers.get('x-public-read-cache')),apiInstanceId:diagnosticId(response.headers.get('x-api-instance-id')),apiInitializationId:diagnosticId(response.headers.get('x-api-initialization-id')),status:response.status,apiRequestId:diagnosticId(response.headers.get('x-request-id')),apiEdgeId:diagnosticId(response.headers.get('x-vercel-id'))};
 if(operation==='presentation'?response.status!==200:!response.ok){
  log('http',upstream);
  const conflict=await responseConflictCode(response);
  await response.body?.cancel().catch(()=>undefined);
  const status=[400,404,409,429].includes(response.status)?response.status:503;
  if(conflict==='language_policy_changed'||conflict==='presentation_release_changed')throw new PublicApiError(status,conflict);
  throw new PublicApiError(status,status===404?'not_found':'presentation_unavailable');
 }
 const reader=response.body?.getReader();if(!reader){log('body',upstream);throw new PublicApiError(503,"invalid_response");}
 let phase:PresentationReadEvent['phase']='body',bytes=0;
 try{
  const bodyStarted=performance.now();const chunks:Uint8Array[]=[];for(;;){const part=await reader.read();if(part.done)break;bytes+=part.value.byteLength;if(bytes>10485760)throw new Error();chunks.push(part.value);}
  const bodyMs=performance.now()-bodyStarted;phase='json';const jsonStarted=performance.now(),raw:unknown=JSON.parse(Buffer.concat(chunks).toString('utf8')),jsonMs=performance.now()-jsonStarted;
  phase='validation';const validationStarted=performance.now(),parts=splitArtworkAddresses(raw,artworkAddresses),result=attachArtworkAddresses(validate(parts.body),parts.addresses);log('complete',{...upstream,bytes,bodyMs,jsonMs,validationMs:performance.now()-validationStarted});return result;
 }catch(error){log(phase,{...upstream,bytes,...failureKind(error)});throw new PublicApiError(503,operation==='presentation'?"presentation_configuration_mismatch":"invalid_response");}
 finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}
}

export async function getPresentationAddress(slug:string,locale:string){
 const config=loadConfig(),query=new URLSearchParams({slug,locale});
 return presentationJson('page-address',query,locale,raw=>validatePresentationAddress(raw,{profileId:stringValue(config,"SITE_PROFILE"),locale}));
}
