import {resolveArtworkView} from "./artwork-view";
import {rattonArtworkImageSizes} from "./ratton-artwork-image";
import "server-only";
import {PublicImagePreload} from "../media/public-image-preload";
import {Suspense} from "react";
import {connection} from "next/server";
import {loadSiteContent} from "../i18n/load-site-content";
import {loadConfig} from "../config/env";
import {PublicApiError} from "../api/client";
import {resolveArtworkDocument,artworkMetadata} from "./metadata";
import {ArtworkRouteFrame} from "../../components/artworks/ArtworkRouteFrame";
import {ArtworkRouteState} from "../../components/artworks/ArtworkRouteState";
import {ArtworkFreshnessBoundary} from "../../components/artworks/ArtworkFreshnessBoundary";
export type ArtworkRouteProps={params:Promise<{locale:string;artworkRef:string}>};
async function Frame({params,children}:ArtworkRouteProps&{children:React.ReactNode}){
  const {artworkRef}=await params,site=await loadSiteContent();let publicAddress;try{publicAddress=(await resolveArtworkDocument(artworkRef,site.locale)).experience.artwork.publicAddress;}catch(error){
    // Let the document's error boundary show its closable retry state inside this frame.
    if(!(error instanceof PublicApiError)||![404,503].includes(error.status))throw error;
  }return <ArtworkRouteFrame publicAddress={publicAddress} reference={artworkRef} locale={site.locale} messages={site.messages}>{children}</ArtworkRouteFrame>;
}
export function ArtworkLayout(props:ArtworkRouteProps&{children:React.ReactNode}){return <Suspense fallback={<ArtworkRouteFrame><ArtworkRouteState/></ArtworkRouteFrame>}><Frame {...props}/></Suspense>;}
export async function generateArtworkMetadata({params}:ArtworkRouteProps){const {artworkRef}=await params,site=await loadSiteContent();return artworkMetadata(artworkRef,site.locale);}
async function Document({params}:ArtworkRouteProps){
  await connection();
  const {artworkRef}=await params,site=await loadSiteContent();let document;
  try{document=await resolveArtworkDocument(artworkRef,site.locale);}catch(error){if(error instanceof PublicApiError&&error.status===404)return <ArtworkRouteState status="unavailable"/>;throw error;}
  const ratton=resolveArtworkView(loadConfig().PRESENTATION_ARTWORK_VIEW)==="lucas-ratton",photos=document.experience.artwork.media.slice(0,ratton?3:1);
  return <>{photos.map((photo,index)=><PublicImagePreload key={photo.id} media={photo} sizes={ratton?rattonArtworkImageSizes(photo.width/photo.height):undefined} fetchPriority={index===0?'high':'low'}/>)}<ArtworkFreshnessBoundary initial={document.experience} presentation={document.presentation} siteName={site.siteName} demonstration={loadConfig().DATA_MODE==="mock"}/></>;
}
export function ArtworkPage(props:ArtworkRouteProps){return <Suspense fallback={<ArtworkRouteState/>}><Document {...props}/></Suspense>;}
