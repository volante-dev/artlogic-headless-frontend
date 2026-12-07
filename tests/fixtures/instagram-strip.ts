import type {InstagramPublicProjection,InstagramStripItem} from "../../lib/presentation/instagram-types";
const uuid=(value:number)=>"00000000-0000-4000-8000-"+String(value).padStart(12,"0");
export function instagramFixture(count=15,now=Date.now()):InstagramPublicProjection{
 const items:InstagramStripItem[]=Array.from({length:count},(_,i)=>({id:uuid(i+100),postedAt:new Date(now-i*86400000).toISOString(),mediaType:(["image","video","carousel"] as const)[i%3]!,permalink:"https://www.instagram.com/p/fixture"+i+"/",image:{assetId:uuid(i+200),width:640,height:640,alt:i%2===0?"Synthetic fixture "+i:null,variants:[160,320,640].map(width=>({url:"https://link-bio-images.example.test/"+i+"/"+width+".webp?signature=fixture",width,height:width,expiresAt:new Date(now+300000).toISOString()}))}}));
 return {schemaVersion:1,scope:"public",releaseId:uuid(1),pageKey:"home",locale:"fr",placements:[{id:uuid(3),afterSectionId:null,side:"afterTeam",order:0}],resolvedTeamPlacement:null,feed:{state:count?"ready":"empty",sourceEpoch:"fixture-epoch",revision:"fixture-revision",verifiedAt:new Date(now).toISOString(),validUntil:new Date(now+240000).toISOString(),items}};
}
export const instagramFixtureOrigins=["https://link-bio-images.example.test"];
