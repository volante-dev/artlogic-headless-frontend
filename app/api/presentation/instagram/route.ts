import {requestRoutingPolicy,withPublicLanguageRequest} from "@/lib/i18n/request-language";
import {getPublicBasePresentation} from "@/lib/presentation/client";
import {instagramAvailable,InstagramReleaseChanged,InstagramReadError,instagramRenderEnabled,readPublicInstagram} from "@/lib/presentation/instagram-client";
import {pageKeys,type PageKey} from "@/lib/presentation/types";
const noStore={"Cache-Control":"private, no-store"};
function denied(status:number,code:string){return Response.json({error:{code}},{status,headers:noStore});}
export async function GET(request:Request){return withPublicLanguageRequest(()=>serve(request));}
async function serve(request:Request){
 if(!instagramRenderEnabled())return denied(404,"not_found");
 const q=new URL(request.url).searchParams,pageKey=q.get("pageKey") as PageKey,locale=q.get("locale"),releaseId=q.get("releaseId");
 if([...q.keys()].length!==3||!pageKeys.includes(pageKey)||!locale||!releaseId||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(releaseId))return denied(400,"invalid_request");
 try{
  if(!(await requestRoutingPolicy()).locales.some(l=>l.code===locale))return denied(400,"invalid_request");
  if(!await instagramAvailable())return denied(404,"not_found");
  let projection;
  try{projection=await readPublicInstagram(releaseId,pageKey,locale);}
  catch(error){
   if(!(error instanceof InstagramReleaseChanged))throw error;
   try{const fresh=await getPublicBasePresentation(pageKey,locale);projection=await readPublicInstagram(fresh.releaseId,pageKey,locale);}
   catch{return denied(409,"instagram_release_changed");}
  }
  return Response.json({schemaVersion:1,requestedReleaseId:releaseId,projection},{headers:noStore});
 }catch(error){
  // The visitor only sees a missing strip: without this trace the reason of a 503 is lost.
  if(!(error instanceof InstagramReadError&&error.status===404))console.warn(JSON.stringify({event:"public_instagram_unavailable",pageKey,locale,reason:error instanceof InstagramReadError?error.message:error instanceof Error&&/^[A-Za-z0-9_.-]{1,80}$/.test(error.message)?error.message:error instanceof Error?error.name:"unknown"}));
  return denied(error instanceof InstagramReadError&&error.status===404?404:503,error instanceof InstagramReadError&&error.status===404?"not_found":"instagram_unavailable");}
}
