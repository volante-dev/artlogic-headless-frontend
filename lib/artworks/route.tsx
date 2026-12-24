import {artworkRequestContext} from "./artwork-document-request";
import {resolveArtworkView} from "./artwork-view";
import {rattonArtworkImageSizes} from "./ratton-artwork-image";
import "server-only";
import {PublicImagePreload} from "../media/public-image-preload";
import {getPublicPresentation} from "../presentation/client";
import {ArtworkSupplementalSections} from "../../page-composer/ArtworkSupplementalSections";
import {Suspense} from "react";
import {connection} from "next/server";
import {loadSiteContent} from "../i18n/load-site-content";
import {loadConfig} from "../config/env";
import {PublicApiError} from "../api/client";
import {resolveArtworkDocument,warmArtworkDocument,artworkMetadata} from "./metadata";
import {ArtworkRouteFrame} from "../../components/artworks/ArtworkRouteFrame";
import {ArtworkRouteState} from "../../components/artworks/ArtworkRouteState";
import {ArtworkFreshnessBoundary} from "../../components/artworks/ArtworkFreshnessBoundary";
export type ArtworkRouteProps={params:Promise<{locale:string;artworkRef:string}>};
async function Frame({params,children}:ArtworkRouteProps&{children:React.ReactNode}){
  const {artworkRef}=await params;void warmArtworkDocument(artworkRef);const site=await loadSiteContent();let publicAddress,document;try{document=await resolveArtworkDocument(artworkRef,site.locale);publicAddress=document.experience.artwork.publicAddress;}catch(error){
    // Let the document's error boundary show its closable retry state inside this frame.
    if(!(error instanceof PublicApiError)||![404,503].includes(error.status))throw error;
  }return <ArtworkRouteFrame optimized={loadConfig().PUBLIC_ARTWORK_DOCUMENT_RENDER_ENABLED==="true"} loaderPreview={document?.loaderPreview} publicAddress={publicAddress} reference={artworkRef} locale={site.locale} messages={site.messages}>{children}</ArtworkRouteFrame>;
}
export function ArtworkLayout(props:ArtworkRouteProps&{children:React.ReactNode}){return <Suspense fallback={<ArtworkRouteFrame optimized={loadConfig().PUBLIC_ARTWORK_DOCUMENT_RENDER_ENABLED==="true"}><ArtworkRouteState/></ArtworkRouteFrame>}><Frame {...props}/></Suspense>;}
export async function generateArtworkMetadata({params}:ArtworkRouteProps){const {artworkRef}=await params;void warmArtworkDocument(artworkRef);const site=await loadSiteContent();return artworkMetadata(artworkRef,site.locale);}
async function Supplements({document,siteName,demonstration}:{
 document:Awaited<ReturnType<typeof resolveArtworkDocument>>;siteName:string;demonstration:boolean
}){
 const {presentation:core,experience}=document;
 try{
  const presentation=await getPublicPresentation("artworkDetail",experience.locale,core.releaseId,undefined,false,false,false,undefined,AbortSignal.timeout(5000));
  if(presentation.releaseId!==core.releaseId||presentation.locale!==core.locale||presentation.profileId!==core.profileId)return null;
  return <ArtworkSupplementalSections presentation={presentation} artwork={experience.artwork} siteName={siteName} demonstration={demonstration}/>;
 }catch{return null;}
}
async function Document({params}:ArtworkRouteProps){
  await connection();
  const {artworkRef}=await params;void warmArtworkDocument(artworkRef);const site=await loadSiteContent();let document;
  try{document=await resolveArtworkDocument(artworkRef,site.locale);}catch(error){if(error instanceof PublicApiError&&error.status===404)return <ArtworkRouteState status="unavailable"/>;throw error;}
  const ratton=resolveArtworkView(loadConfig().PRESENTATION_ARTWORK_VIEW)==="lucas-ratton";
  // The optimized server-rendered photo already declares its responsive
  // source and fetch priority. A second hint can select a different size
  // before the browser has settled the viewport.
  const photos=document.optimized?[]:document.experience.artwork.media.slice(0,ratton?3:1);
  const demonstration=loadConfig().DATA_MODE==="mock";
  const supplements=document.optimized?<Suspense fallback={null}><Supplements document={document} siteName={site.siteName} demonstration={demonstration}/></Suspense>:null;
  const traceId=(await artworkRequestContext())?.traceId;
  return <>{traceId&&<span hidden data-artwork-document-trace-id={traceId}/>}{photos.map((photo,index)=><PublicImagePreload key={photo.id} media={photo} sizes={ratton?rattonArtworkImageSizes(photo.width/photo.height):undefined} fetchPriority={index===0?'high':'low'}/>)}<ArtworkFreshnessBoundary optimized={document.optimized} initial={document.experience} presentation={document.presentation} siteName={site.siteName} demonstration={demonstration} supplementalContent={supplements}/></>;
}
export function ArtworkPage(props:ArtworkRouteProps){return <Suspense fallback={<ArtworkRouteState/>}><Document {...props}/></Suspense>;}
