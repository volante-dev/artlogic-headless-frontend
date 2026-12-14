import "server-only";
import {logArtworkRequest} from "./artwork-document-diagnostics";
import {cache} from "react";
import {headers} from "next/headers";
import {loadConfig,stringValue} from "../config/env";
import {PublicApiError} from "../api/client";
import {requestLanguagePolicy} from "../i18n/request-language";
import {siteContentCatalogueCandidates} from "../api/site-content";
import {ARTWORK_DOCUMENT_HEADERS,ARTWORK_DOCUMENT_RESPONSE_MAX} from "./artwork-document-schemas.generated";
import {validatePublicArtworkDocument,type ArtworkDocumentExpected} from "./artwork-document-validate";
import {ARTWORK_BUDGET_HEADER,ARTWORK_TRACE_HEADER,artworkFetchSignal} from "./artwork-document-budget";
import {artworkRequestContext,newArtworkRequestContext,ARTWORK_ROUTING_ID,ARTWORK_ROUTING_PATH,ARTWORK_ROUTING_CONTEXT} from "./artwork-document-request";
async function boundedJson(response:Response,max:number,signal:AbortSignal){
 const reader=response.body?.getReader();if(!reader)throw new PublicApiError(503,"invalid_response");
 try{const chunks:Uint8Array[]=[];let bytes=0;for(;;){signal.throwIfAborted();const part=await reader.read();if(part.done)break;bytes+=part.value.length;if(bytes>max)throw Error();chunks.push(part.value);}return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;}catch{throw new PublicApiError(503,"invalid_response");}finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}
}
async function requestDocument(expected:ArtworkDocumentExpected,context:NonNullable<Awaited<ReturnType<typeof artworkRequestContext>>>){
 if(!/^[a-z0-9-]{1,113}$/i.test(expected.reference)||!/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/.test(expected.locale))throw new PublicApiError(404,"not_found");
 const config=loadConfig(),remaining=context.budget.apiRemaining();if(remaining<=0)throw new PublicApiError(503,"service_unavailable");
 const sig=artworkFetchSignal(remaining),start=performance.now(),q=new URLSearchParams({locale:expected.locale,revision:expected.policy.publicRevision,catalogue:expected.catalogue});
 const response=await fetch(stringValue(config,"BACKEND_URL").replace(/\/$/,"")+"/v1/public/artwork-documents/"+encodeURIComponent(expected.reference)+"?"+q,{headers:{Accept:"application/json","Cache-Control":"no-cache",...Object.fromEntries(ARTWORK_DOCUMENT_HEADERS.map(x=>[x,"1"])),"X-Site-Language-Revision":expected.policy.publicRevision,[ARTWORK_BUDGET_HEADER]:String(remaining),[ARTWORK_TRACE_HEADER]:context.traceId},cache:"no-store",credentials:"omit",redirect:"error",signal:sig}).catch(()=>{throw new PublicApiError(503,"service_unavailable");});
 const negotiated=response.headers.get("x-artwork-document-contract")==="1";
 if(!negotiated){await response.body?.cancel().catch(()=>undefined);throw new PublicApiError(503,"invalid_response");}
 if(!response.ok){
  const raw=await boundedJson(response,65536,sig).catch(()=>null) as {error?:{code?:string;details?:{field:string;reason:string}[]}}|null;
  const code=raw?.error?.code??"service_unavailable";if(response.status===404)throw new PublicApiError(404,"not_found");if(response.status===409&&["language_policy_changed","address_context_changed"].includes(code))throw new PublicApiError(409,code);
  if(response.status===503&&code==="capability_unavailable"&&raw?.error?.details?.some(x=>x.field==="catalogue"&&x.reason==="unsupported_catalogue"))throw new PublicApiError(503,code,undefined,raw.error.details);
  throw new PublicApiError(503,code==="capability_unavailable"?"capability_unavailable":"service_unavailable");
 }
 const raw=await boundedJson(response,ARTWORK_DOCUMENT_RESPONSE_MAX,sig);
 const result=validatePublicArtworkDocument(raw,expected,response.headers,performance.now()-start);
 logArtworkRequest(context.traceId,"response_body",start,{status:response.status,mode:result.mode});
 return result;
}
export const loadOptimizedArtworkDocument=cache(async(reference:string,locale:string)=>{
 const config=loadConfig();if(config.PUBLIC_ARTWORK_DOCUMENT_RENDER_ENABLED!=="true")return null;
 const context=await artworkRequestContext()??newArtworkRequestContext(true),read=await requestLanguagePolicy(),h=await headers();
 if(read.kind!=="runtime"||!read.policy.locales.some(l=>l.code===locale))throw new PublicApiError(503,"language_policy_unavailable");
 const candidates=siteContentCatalogueCandidates();
 for(const catalogue of candidates){
  try{return await requestDocument({siteId:stringValue(config,"SITE_ID"),profileId:stringValue(config,"SITE_PROFILE"),locale,catalogue,reference,policy:read.policy,resolvedId:h.get(ARTWORK_ROUTING_ID)??undefined,resolvedPath:h.get(ARTWORK_ROUTING_PATH)??undefined,resolvedContext:h.get(ARTWORK_ROUTING_CONTEXT)??undefined},context);}
  catch(error){if(catalogue===candidates.at(-1)||!(error instanceof PublicApiError)||error.code!=="capability_unavailable"||!error.details.some(d=>d.field==="catalogue"&&d.reason==="unsupported_catalogue"))throw error;}
 }
 throw new PublicApiError(503,"service_unavailable");
});
