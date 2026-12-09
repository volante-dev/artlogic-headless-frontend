import "server-only";
import {cache} from "react";
import {loadConfig} from "../config/env";
import {loadPublicHome} from "./load-public-home";
import {instagramIsCritical} from "./dynamic-slots";
import {readPublicInstagramWithSignal} from "../presentation/instagram-client";
import {readTeam} from "../presentation/team-client";
import {hasRuntimeModule} from "../i18n/site-messages";
import {authorizedItems} from "../../components/instagram-strip/feed-state";
import type {InstagramPublicProjection} from "../presentation/instagram-types";
import type {PublicPresentation} from "../presentation/types";

export const loadHomePresentation=cache(async()=>{
 const core=await loadPublicHome();if(!core)return null;
 let presentation:PublicPresentation={...core.presentation,homeOptimized:true};
 const config=loadConfig(),ig=core.instagram;
 const enabled=config.PRESENTATION_INSTAGRAM_STRIP_RENDER_ENABLED==="true"&&hasRuntimeModule(core.content.messages,presentation.locale,"instagram_strip");
 const critical=enabled&&(ig.state==="unavailable"||ig.state==="available"&&instagramIsCritical(presentation,ig.placements,ig.resolvedTeamPlacement));
 // One bounded shared deadline for all unknown or critical slots.
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),1000);
 const bounded=<T>(promise:Promise<T>)=>Promise.race([promise.catch(()=>null),new Promise<null>(resolve=>controller.signal.addEventListener("abort",()=>resolve(null),{once:true}))]);
 try{
  const [team,instagram]=await Promise.all([
   presentation.teamExtension===null?bounded(readTeam(presentation,controller.signal,core.policy.publicRevision)):Promise.resolve(presentation.teamExtension),
   critical?bounded(readPublicInstagramWithSignal(presentation.releaseId,"home",presentation.locale,controller.signal,core.policy.publicRevision)):Promise.resolve(null)
  ]);
  if(team!==undefined)presentation={...presentation,teamExtension:team};
  if(critical){
   // An unresolved leading slot must not insert itself above a visible hero later.
   if(instagram&&authorizedItems(instagram,Date.now()).length)presentation={...presentation,instagramExtension:instagram,homeCriticalInstagram:true};
  }else if(enabled&&ig.state==="available"&&ig.placements.length){
   const pending:InstagramPublicProjection={schemaVersion:1,scope:"public",releaseId:presentation.releaseId,pageKey:"home",locale:presentation.locale,placements:ig.placements,resolvedTeamPlacement:ig.resolvedTeamPlacement,feed:null};
   // Team recovery can reveal a leading placement. Never defer a slot now known to affect it.
   if(!instagramIsCritical(presentation,pending.placements,pending.resolvedTeamPlacement))presentation={...presentation,instagramExtension:pending,homeDeferredInstagram:true};
  }
 }finally{clearTimeout(timeout);controller.abort();}
 return presentation;
});
