import "server-only";
import {loadConfig,numberValue,stringValue} from "../config/env";
import {PublicApiError} from "../api/client";
import {HOME_RESPONSE_MAX} from "./contracts.generated";
import {validatePublicHome,type HomeExpected} from "./validate-public-home";
export async function boundedHomeJson(response:Response,max=HOME_RESPONSE_MAX):Promise<unknown>{
 const reader=response.body?.getReader();if(!reader)throw new PublicApiError(503,"invalid_response");
 try{const parts:Uint8Array[]=[];let size=0;for(;;){const p=await reader.read();if(p.done)break;size+=p.value.byteLength;if(size>max)throw new Error();parts.push(p.value);}return JSON.parse(Buffer.concat(parts).toString("utf8"));}
 catch{throw new PublicApiError(503,"invalid_response");}finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}
}
export async function getPublicHome(expected:HomeExpected){
 const config=loadConfig(),started=performance.now(),query=new URLSearchParams({locale:expected.locale,revision:expected.policy.publicRevision,catalogue:expected.catalogue});
 const response=await fetch(stringValue(config,"BACKEND_URL").replace(/\/$/,"")+"/v1/public/home?"+query,{headers:{Accept:"application/json","X-Home-Projection-Contract":"1","X-Site-Language-Contract":"1","X-Site-Language-Revision":expected.policy.publicRevision,"X-Artwork-Address-Contract":"1","X-Page-SEO-Contract":"1","X-Footer-Location-Contract":"1","X-Team-Position-Contract":"1","X-Presentation-Animated-Webp":"1","X-Section-Image-Visibility-Contract":"1"},cache:"no-store",redirect:"error",signal:AbortSignal.timeout(numberValue(config,"PUBLIC_PAGE_REQUEST_TIMEOUT_MS"))});
 const negotiated=response.headers.get("x-home-projection-contract")==="1";
 if(response.status!==200){
  const raw=negotiated?await boundedHomeJson(response,65536).catch(()=>null):null;if(!negotiated)await response.body?.cancel().catch(()=>undefined);
  const error=(raw as {error?:{code?:string;details?:{field:string;reason:string}[]}}|null)?.error;
  if(response.status===409&&error?.code==="language_policy_changed")throw new PublicApiError(409,"language_policy_changed");
  if(response.status===503&&error?.code==="capability_unavailable"&&error.details?.length===1&&error.details[0]?.field==="catalogue"&&error.details[0].reason==="unsupported_catalogue")throw new PublicApiError(503,"capability_unavailable",undefined,error.details);
  throw new PublicApiError(503,"home_unavailable");
 }
 if(!negotiated||response.headers.get("content-type")?.split(";")[0]!=="application/json"){await response.body?.cancel();throw new PublicApiError(503,"invalid_response");}
 const body=await boundedHomeJson(response);
 return validatePublicHome(body,expected,response.headers,performance.now()-started);
}
