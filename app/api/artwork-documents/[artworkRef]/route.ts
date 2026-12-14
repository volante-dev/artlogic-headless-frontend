import {loadOptimizedArtworkDocument} from "@/lib/artworks/artwork-document-server";
import {withRuntimeLanguageRequest} from "@/lib/i18n/request-language";
import {readArtworkLanguagePolicy} from "@/lib/i18n/runtime-policy";
import {PublicApiError,privateHeaders} from "@/lib/api/client";
import {newArtworkRequestContext,withArtworkRequestContext} from "@/lib/artworks/artwork-document-request";
import {ARTWORK_TRACE_HEADER,artworkFetchSignal} from "@/lib/artworks/artwork-document-budget";

export async function GET(request:Request,{params}:{params:Promise<{artworkRef:string}>}){
 const context=newArtworkRequestContext(true);
 const {artworkRef}=await params;
 const query=new URL(request.url).searchParams;
 const [locale,...duplicates]=query.getAll("locale");
 const headers={...privateHeaders,"X-Artwork-Document-Contract":"1",[ARTWORK_TRACE_HEADER]:context.traceId};
 if(!locale||duplicates.length||[...query.keys()].some(key=>key!=="locale")){
  return Response.json({error:{code:"invalid_request"}},{status:400,headers});
 }
 return withArtworkRequestContext(context,async()=>{
  try{
   const policy=await readArtworkLanguagePolicy(AbortSignal.any([request.signal,artworkFetchSignal(context.budget.apiRemaining())]));
   const loaded=await withRuntimeLanguageRequest(policy,()=>loadOptimizedArtworkDocument(artworkRef,locale));
   if(!loaded)throw new PublicApiError(503,"capability_unavailable");
   return Response.json(loaded.body,{headers});
  }catch(error){
   return Response.json({error:{code:error instanceof PublicApiError?error.code:"service_unavailable"}},{
    status:error instanceof PublicApiError?error.status:503,headers
   });
  }
 });
}
