import "server-only";
import {validateArtworkDocument} from "./artwork-document-schemas.generated";
import {parseAddressedExperience} from "./addresses";
import {validatePublicPresentation} from "../presentation/validate-response";
import {decodeRuntimeSiteContent} from "../api/site-content";
import {decodeLanguagePolicy,languageLeaseRemaining,type PublicLanguagePolicy} from "../i18n/language-policy-protocol";
import {PublicApiError} from "../api/client";
import type {PublicPresentation} from "../presentation/types";
export type ArtworkLoaderPreview={assetId:string;version:string;width:number;height:number;byteSize:number;path:string};
type Body={schemaVersion:1;scope:"public";siteId:string;dataNamespace:string;locale:string;catalogueId:string;profileId:string;manifestFingerprint:string;releaseId:string;addressRevision:string;catalogRevision:string;mode:"prepared"|"mixed"|"fresh";contextProof:string;artworkProof:string;siteContent:Record<string,unknown>;experience:unknown;essentialPresentation:unknown;loaderPreview:ArtworkLoaderPreview|null;supplemental:"not_requested"};
export interface ArtworkDocumentExpected{siteId:string;profileId:string;locale:string;catalogue:string;reference:string;policy:PublicLanguagePolicy;resolvedId?:string;resolvedPath?:string;resolvedContext?:string}
export function validatePublicArtworkDocument(value:unknown,expected:ArtworkDocumentExpected,headers:Headers,elapsed:number){
 try{
  if(!validateArtworkDocument(value))throw Error("schema");
  const body=value as Body;
  if(body.siteId!==expected.siteId||body.profileId!==expected.profileId||body.locale!==expected.locale||body.catalogueId!==expected.catalogue)throw Error("identity");
  const policy=decodeLanguagePolicy(body.siteContent.policy,expected.siteId);
  if(policy.publicRevision!==expected.policy.publicRevision||policy.defaultLocale!==expected.policy.defaultLocale||JSON.stringify(policy.locales)!==JSON.stringify(expected.policy.locales)||languageLeaseRemaining(policy,headers,elapsed)<=0)throw Error("language");
  const content=decodeRuntimeSiteContent(body.siteContent,body.locale,body.catalogueId,policy);
  const experience=parseAddressedExperience(body.experience,true);
  const presentation:PublicPresentation=validatePublicPresentation(body.essentialPresentation,{profileId:body.profileId,pageKey:"artworkDetail",locale:body.locale});
  const address=experience.artwork.publicAddress;
  if(!address||experience.presentationReleaseId!==body.releaseId||presentation.releaseId!==body.releaseId||presentation.manifestFingerprint!==body.manifestFingerprint||presentation.sections.length!==1||presentation.sections[0]?.type!=="artworkDetails")throw Error("release");
  if(expected.resolvedId&&address.artworkId!==expected.resolvedId||expected.resolvedPath&&address.canonicalPath!==expected.resolvedPath||expected.resolvedContext&&experience.artworkAddresses?.contextRevision!==expected.resolvedContext)throw new PublicApiError(409,"address_context_changed");
  if(expected.reference!==address.slug&&expected.reference!==address.artworkId&&!expected.resolvedId)throw new PublicApiError(409,"address_context_changed");
  return {body,content,experience,presentation,loaderPreview:body.loaderPreview,mode:body.mode};
 }catch(error){if(error instanceof PublicApiError)throw error;throw new PublicApiError(503,"invalid_response");}
}
export type LoadedArtworkDocument=ReturnType<typeof validatePublicArtworkDocument>;
