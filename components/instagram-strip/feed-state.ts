import type {InstagramStripExtension,InstagramPublicProjection,InstagramStripItem} from "../../lib/presentation/instagram-types";
export function authorizedItems(projection:InstagramStripExtension|null|undefined,now:number):InstagramStripItem[]{
 const feed=projection?.feed;if(!feed||!(feed.state==="ready"||feed.state==="degraded")||!feed.validUntil||Date.parse(feed.validUntil)<=now)return [];
 return feed.items.filter(item=>item.image.variants.some(variant=>Date.parse(variant.expiresAt)>now));
}
export function acceptPublicRefresh(current:InstagramPublicProjection,next:InstagramPublicProjection):InstagramPublicProjection{
 if(next.pageKey!==current.pageKey||next.locale!==current.locale)throw new Error("instagram_identity_changed");
 const sameHint=JSON.stringify(current.resolvedTeamPlacement)===JSON.stringify(next.resolvedTeamPlacement);
 const placements=sameHint?current.placements.filter(p=>next.placements.some(n=>p.id===n.id&&p.afterSectionId===n.afterSectionId&&p.order===n.order&&p.side===n.side)):[];
 return {...next,placements,resolvedTeamPlacement:placements.length?next.resolvedTeamPlacement:null,feed:placements.length?next.feed:null};
}
export function focusReplacement(previous:readonly string[],survivors:readonly string[],focused:string){
 const index=previous.indexOf(focused);if(index<0)return null;
 if(survivors.includes(focused))return focused;
 return previous.slice(index+1).find(id=>survivors.includes(id))??previous.slice(0,index).reverse().find(id=>survivors.includes(id))??null;
}

/** Server composition guard; the shared provider also enforces expiry on the client. */
export function hasAuthorizedInstagram(projection:InstagramStripExtension|null|undefined):boolean{return authorizedItems(projection,Date.now()).length>0;}

/** A failed initial sidecar read proves no placement. Only a response for the
 * exact core release can establish its first placement. Later refreshes keep
 * the existing intersection rules. */
export function acceptInitialPublicRefresh(current:InstagramPublicProjection,next:InstagramPublicProjection):InstagramPublicProjection|null{
 return next.releaseId===current.releaseId&&next.pageKey===current.pageKey&&next.locale===current.locale?next:null;
}
export function instagramNeedsRecovery(projection:InstagramStripExtension,expired:boolean,omitted:ReadonlySet<string>,now:number,awaitingInitial:boolean):boolean{
 if(awaitingInitial)return true;
 if(projection.scope!=="public"||!projection.placements.length||!projection.feed||projection.feed.state==="suspended")return false;
 return expired||projection.feed.state==="unavailable"||projection.feed.state==="empty"||!authorizedItems(projection,now).some(item=>!omitted.has(item.id));
}
