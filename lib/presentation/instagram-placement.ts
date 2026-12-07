import type {InstagramPlacement,InstagramTeamHint} from "./instagram-types";

/** Slot IDs are resolved on the release's server. Never reinterpret an unknown ID
 * as the last slot of an older document (unlike the legacy 036 fallback). */
export function instagramAnchor(anchor:string|null,supplementalAnchor?:string):string|null{
 return anchor===supplementalAnchor?null:anchor;
}
export function instagramSlot(sections:readonly {id:string}[],placement:Pick<InstagramPlacement,"afterSectionId">,supplementalAnchor?:string):number|null{
 const anchor=instagramAnchor(placement.afterSectionId,supplementalAnchor);
 if(anchor===null)return 0;
 const index=sections.findIndex(section=>section.id===anchor);return index<0?null:index+1;
}
export function instagramSlots(sections:readonly {id:string}[],placements:readonly InstagramPlacement[],index:number,supplementalAnchor?:string){
 const inSlot=placements.filter(p=>instagramSlot(sections,p,supplementalAnchor)===index).sort((a,b)=>a.order-b.order||a.id.localeCompare(b.id));
 return {before:inSlot.filter(p=>p.side==="beforeTeam"),after:inSlot.filter(p=>p.side==="afterTeam")};
}
export function instagramTeamHint(sections:readonly {id:string}[],hint:InstagramTeamHint|null|undefined,teamId:string|undefined,supplementalAnchor?:string){
 return hint&&hint.id===teamId&&instagramSlot(sections,hint,supplementalAnchor)!==null?{...hint,afterSectionId:instagramAnchor(hint.afterSectionId,supplementalAnchor)}:null;
}
