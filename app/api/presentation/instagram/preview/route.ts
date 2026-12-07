import {configuredLocalePolicy,loadConfig} from "@/lib/config/env";
import {pageKeys,type PageKey} from "@/lib/presentation/types";
import {instagramRenderEnabled,InstagramReadError} from "@/lib/presentation/instagram-client";
import {readInstagramPreviewStrict} from "@/lib/presentation/instagram-preview-client";
import {PublicApiError} from "@/lib/api/client";
const headers={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow, noarchive"};
export async function GET(request:Request){
 const deny=(status:number)=>Response.json({error:{code:status===401?"preview_unauthorized":"preview_unavailable"}},{status,headers});
 if(!instagramRenderEnabled())return deny(404);
 const q=new URL(request.url).searchParams,pageKey=q.get("pageKey") as PageKey,locale=q.get("locale"),snapshotId=q.get("snapshotId");
 if([...q.keys()].length!==3||!pageKeys.includes(pageKey)||!locale||!configuredLocalePolicy(loadConfig()).locales.some(l=>l.code===locale)||!snapshotId||!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(snapshotId))return deny(400);
 try{return Response.json(await readInstagramPreviewStrict(snapshotId,pageKey,locale),{headers});}
 catch(error){const status=(error instanceof PublicApiError||error instanceof InstagramReadError)&&[400,401,403,404].includes(error.status)?error.status:503;return deny(status);}
}
