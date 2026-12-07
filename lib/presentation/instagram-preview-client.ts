import "server-only";
import {cache} from "react";
import {stringValue,loadConfig,listValue} from "../config/env";
import {previewHandle} from "./preview-cookies";
import {instagramRenderEnabled,instagramJson} from "./instagram-client";
import {validateInstagramProjection} from "./validate-instagram-response";
import type {PageKey} from "./types";
export const readInstagramPreviewStrict=cache(async(snapshotId:string,pageKey:PageKey,locale:string)=>{
 const raw=await instagramJson("/v1/preview/presentation/instagram?"+new URLSearchParams({pageKey,locale}),{"X-Preview-Key":stringValue(loadConfig(),"PREVIEW_SERVICE_KEY"),"X-Preview-Session":await previewHandle()},true);
 return validateInstagramProjection(raw,{scope:"preview",id:snapshotId,pageKey,locale},listValue(loadConfig(),"PUBLIC_MEDIA_DELIVERY_ORIGINS_JSON"));
});
export async function readInstagramPreview(snapshotId:string,pageKey:PageKey,locale:string){
 // Public capability is deliberately not required: the protected draft preview can explain a source outage.
 if(!instagramRenderEnabled())return null;
 try{return await readInstagramPreviewStrict(snapshotId,pageKey,locale);}catch{console.warn("presentation_instagram_preview_unavailable",{pageKey,locale});return null;}
}
