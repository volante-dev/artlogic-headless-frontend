import type {InstagramStripExtension,InstagramPublicProjection,InstagramPreviewProjection,InstagramFeed} from "./instagram-types";
import type {PageKey} from "./types";
type Obj=Record<string,unknown>;
type Expected={scope:"public"|"preview";id:string;pageKey:PageKey;locale:string};
function fail():never{throw new Error("invalid_instagram_projection");}
function obj(value:unknown,required:readonly string[],optional:readonly string[]=[]):Obj{
 if(!value||typeof value!=="object"||Array.isArray(value))fail();
 const v=value as Obj;if(required.some(key=>!Object.hasOwn(v,key))||Object.keys(v).some(key=>!required.includes(key)&&!optional.includes(key)))fail();return v;
}
const uuid=(v:unknown):v is string=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const opaque=(v:unknown)=>typeof v==="string"&&v.length>0&&v.length<=256&&!/[\x00-\x1f\x7f]/.test(v);
const int=(v:unknown,min:number,max:number)=>typeof v==="number"&&Number.isInteger(v)&&v>=min&&v<=max;
const date=(v:unknown):number=>typeof v==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,9})?(?:Z|[+-]\d\d:\d\d)$/.test(v)?Date.parse(v):NaN;
export function validateInstagramPermalink(value:unknown):string{
 if(typeof value!=="string"||value.length>2048||!/^https:\/\/www\.instagram\.com\/(?:p|reel|tv)\/[A-Za-z0-9_-]+\/$/.test(value))fail();
 return value;
}
function coverUrl(value:unknown,origins?:readonly string[]){
 if(typeof value!=="string"||value.length>8192||/[\x00-\x20\x7f]/.test(value))fail();
 let url:URL;try{url=new URL(value);}catch{fail();}
 if(url.protocol!=="https:"||url.username||url.password||url.hash||url.port&&url.port!=="443"||/(?:^|\.)(?:instagram\.com|facebook\.com|fbcdn\.net|cdninstagram\.com|meta\.com|fbsbx\.com)$/i.test(url.hostname)||origins&&!origins.includes(url.origin))fail();
 if(!origins&&(url.hostname==="localhost"||url.hostname.endsWith(".localhost")||/^\d+\.\d+\.\d+\.\d+$/.test(url.hostname)||url.hostname.includes(":")))fail();
}
export function validateInstagramCapability(value:unknown):boolean{
 const v=obj(value,["schemaVersion","available"]);if(v.schemaVersion!==1||typeof v.available!=="boolean")fail();return v.available;
}
function validateFeed(value:unknown,origins?:readonly string[]):InstagramFeed{
 const v=obj(value,["state","sourceEpoch","revision","verifiedAt","validUntil","items"]);
 const state=v.state;if(!["ready","degraded","empty","suspended","unavailable"].includes(String(state))||!Array.isArray(v.items)||v.items.length>15)fail();
 const noProof=state==="suspended"||state==="unavailable";
 if(noProof){if(v.items.length||v.verifiedAt!==null||v.validUntil!==null||v.sourceEpoch!==null&&!opaque(v.sourceEpoch)||v.revision!==null&&!opaque(v.revision))fail();}
 else {if(!opaque(v.sourceEpoch)||!opaque(v.revision)||!Number.isFinite(date(v.verifiedAt))||!Number.isFinite(date(v.validUntil))||date(v.validUntil)<date(v.verifiedAt)||date(v.validUntil)-date(v.verifiedAt)>240000)fail();}
 if(state==="ready"&&!v.items.length||state==="empty"&&v.items.length)fail();
 const ids=new Set<unknown>();let previous=Infinity;
 for(const input of v.items){
  const item=obj(input,["id","postedAt","mediaType","permalink","image"]);
  if(!uuid(item.id)||ids.has(item.id)||!Number.isFinite(date(item.postedAt))||date(item.postedAt)>previous||!["image","video","carousel"].includes(String(item.mediaType)))fail();
  ids.add(item.id);previous=date(item.postedAt);validateInstagramPermalink(item.permalink);
  const image=obj(item.image,["assetId","width","height","alt","variants"]);
  if(!uuid(image.assetId)||!int(image.width,1,100000)||!int(image.height,1,100000)||image.alt!==null&&(typeof image.alt!=="string"||image.alt.length>2048)||!Array.isArray(image.variants)||!image.variants.length||image.variants.length>16)fail();
  const widths=new Set<unknown>();
  for(const candidate of image.variants){
   const variant=obj(candidate,["url","width","height","expiresAt"]);coverUrl(variant.url,origins);
   if(!int(variant.width,1,100000)||!int(variant.height,1,100000)||widths.has(variant.width)||!Number.isFinite(date(variant.expiresAt))||date(variant.expiresAt)<date(v.validUntil)||date(variant.expiresAt)-date(v.verifiedAt)>300000)fail();
   widths.add(variant.width);
  }
 }
 return value as InstagramFeed;
}
export function validateInstagramProjection(value:unknown,expected:Expected&{scope:"public"},origins?:readonly string[]):InstagramPublicProjection;
export function validateInstagramProjection(value:unknown,expected:Expected&{scope:"preview"},origins?:readonly string[]):InstagramPreviewProjection;
export function validateInstagramProjection(value:unknown,expected:Expected,origins?:readonly string[]):InstagramStripExtension{
 const id=expected.scope==="public"?"releaseId":"snapshotId";
 const v=obj(value,["schemaVersion","scope",id,"pageKey","locale","placements","resolvedTeamPlacement","feed",...(expected.scope==="preview"?["revision","source"]:[])]);
 if(v.schemaVersion!==1||v.scope!==expected.scope||!uuid(v[id])||v[id]!==expected.id||v.pageKey!==expected.pageKey||v.locale!==expected.locale||!Array.isArray(v.placements)||v.placements.length>30||expected.scope==="preview"&&!opaque(v.revision))fail();
 const ids=new Set<unknown>();
 for(const input of v.placements){const p=obj(input,["id","afterSectionId","side","order"]);if(!uuid(p.id)||ids.has(p.id)||p.afterSectionId!==null&&!uuid(p.afterSectionId)||!["beforeTeam","afterTeam"].includes(String(p.side))||!int(p.order,0,30))fail();ids.add(p.id);}
 if(v.resolvedTeamPlacement!==null){const team=obj(v.resolvedTeamPlacement,["id","afterSectionId"]);if(!uuid(team.id)||ids.has(team.id)||team.afterSectionId!==null&&!uuid(team.afterSectionId))fail();}
 if(!v.placements.length&&(v.feed!==null||v.resolvedTeamPlacement!==null))fail();
 if(v.placements.length&&v.feed===null)fail();if(v.feed!==null)validateFeed(v.feed,origins);
 if(expected.scope==="preview"&&v.source!==null){
  if(!v.placements.length)fail();
  const source=obj(v.source,["state","account","lastSuccessfulSyncAt","windowCount","usableCount","missingLinkCount","missingCoverCount","reason"]);
  if(!["ready","degraded","empty","suspended","unavailable"].includes(String(source.state))||!["not_connected","not_published","suspended","integration_disabled","media_pending","permalink_pending","temporarily_unavailable","schema_unavailable","none"].includes(String(source.reason))||source.lastSuccessfulSyncAt!==null&&!Number.isFinite(date(source.lastSuccessfulSyncAt)))fail();
  if(source.account!==null){const account=obj(source.account,["id","username"]);if(!uuid(account.id)||typeof account.username!=="string"||account.username.length>256)fail();}
  for(const n of ["windowCount","usableCount","missingLinkCount","missingCoverCount"])if(!int(source[n],0,15))fail();
 }
 return value as InstagramStripExtension;
}
export function validateInstagramEnvelope(value:unknown,expected:Expected&{scope:"public"},origins?:readonly string[]):InstagramPublicProjection{
 const e=obj(value,["schemaVersion","requestedReleaseId","projection"]);if(e.schemaVersion!==1||e.requestedReleaseId!==expected.id)fail();
 const p=e.projection as Obj;if(!p||typeof p!=="object"||!uuid(p.releaseId))fail();
 return validateInstagramProjection(e.projection,{...expected,id:p.releaseId},origins);
}
