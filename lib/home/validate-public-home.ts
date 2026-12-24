import "server-only";
import validate from "./validate.generated";
import {validatePublicPresentation} from "../presentation/validate-response";
import {splitArtworkAddresses,attachArtworkAddresses} from "../artworks/addresses";
import {validateNavigation} from "../navigation/validate";
import {validateTeamProjection} from "../presentation/validate-team-response";
import {decodeRuntimeSiteContent} from "../api/site-content";
import {decodeLanguagePolicy,type PublicLanguagePolicy} from "../i18n/language-policy-protocol";
import type {NavigationPublicProjection} from "../navigation/types";
import type {InstagramPlacement,InstagramTeamHint} from "../presentation/instagram-types";
import type {PublicPresentation} from "../presentation/types";
import {PublicApiError} from "../api/client";

type Body={schemaVersion:1;scope:"public";siteId:string;dataNamespace:string;locale:string;releaseId:string;fenceDigest:string;catalogueId:string;profileId:string;manifestFingerprint:string;mode:"prepared"|"fresh";presentation:unknown;siteContent:Record<string,unknown>;navigation:unknown;team:{state:"ready";projection:unknown}|{state:"disabled"|"unavailable"};instagram:{state:"available";placements:InstagramPlacement[];resolvedTeamPlacement:InstagramTeamHint|null}|{state:"disabled"|"unavailable"}};
export interface HomeExpected {siteId:string;profileId:string;locale:string;catalogue:string;policy:PublicLanguagePolicy;renderTeam:boolean;renderMasterpieces:boolean}
/** The live language lease is the one held by `expected.policy`: the API may answer from its anonymous
 * cache, so the embedded copy only has to describe the same publication. */
export function validatePublicHome(raw:unknown,expected:HomeExpected){
 if(validate(raw)!==true)throw new PublicApiError(503,"invalid_response");
 const body=raw as Body;
 if(body.siteId!==expected.siteId||body.profileId!==expected.profileId||body.locale!==expected.locale||body.catalogueId!==expected.catalogue)throw new PublicApiError(503,"invalid_response");
 const policy=decodeLanguagePolicy(body.siteContent.policy,expected.siteId);
 if(policy.publicRevision!==expected.policy.publicRevision||policy.defaultLocale!==expected.policy.defaultLocale||JSON.stringify(policy.locales)!==JSON.stringify(expected.policy.locales))throw new PublicApiError(503,"invalid_response");
 const content=decodeRuntimeSiteContent(body.siteContent,body.locale,expected.catalogue,policy);
 const parts=splitArtworkAddresses(body.presentation,true),presentation:PublicPresentation=attachArtworkAddresses(validatePublicPresentation(parts.body,{profileId:body.profileId,pageKey:"home",locale:body.locale}),parts.addresses);
 if(presentation.releaseId!==body.releaseId||presentation.manifestFingerprint!==body.manifestFingerprint||parts.addresses?.items.some(a=>a.locale!==body.locale))throw new PublicApiError(503,"invalid_response");
 let navigation=validateNavigation(body.navigation,{scope:"public",locale:body.locale,id:body.releaseId,policy}) as NavigationPublicProjection;
 if(!expected.renderMasterpieces)navigation={...navigation,items:navigation.items.filter(item=>item.pageKey!=="masterpieces")} as NavigationPublicProjection;
 const team=body.team.state==="ready"?validateTeamProjection(body.team.projection,{scope:"public",id:body.releaseId,pageKey:"home",locale:body.locale}):body.team.state==="unavailable"?null:undefined;
 return {presentation:{...presentation,...(expected.renderTeam&&team!==undefined?{teamExtension:team}:{})},content,navigation,instagram:body.instagram,mode:body.mode,policy};
}
export type LoadedHomeCore=ReturnType<typeof validatePublicHome>;
