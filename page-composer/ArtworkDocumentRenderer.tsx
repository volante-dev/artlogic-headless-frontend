"use client";
import {useArtworkView} from "../components/artworks/ArtworkViewProvider";
import dynamic from "next/dynamic";
import type {ReactNode} from "react";
import {ClientComponentsProvider,useClientComponents} from "../clients/ClientComponentsProvider";
import {ArtworkSupplementalSections} from "./ArtworkSupplementalSections";
import {assertRenderableSection} from "./registry";
import type {PublicPresentation} from "../lib/presentation/types";
import type {ArtworkContent} from "../components/artworks/ArtworkInformation";
const RattonArtworkExperience=dynamic(()=>import("../components/artworks/ratton/RattonArtworkExperience").then(module=>module.RattonArtworkExperience));
export interface ArtworkDocumentRendererProps {presentation:Omit<PublicPresentation,"releaseId">&{releaseId?:string};content:ArtworkContent;siteName:string;demonstration?:boolean;optimized?:boolean;supplementalContent?:ReactNode}
/** The required artwork scene always leads; additional sections keep their relative order. */
export function ArtworkDocumentRenderer({presentation,content,siteName,demonstration,optimized,supplementalContent}:ArtworkDocumentRendererProps){
  return <ClientComponentsProvider profileId={presentation.profileId}><ArtworkContents supplementalContent={supplementalContent} optimized={optimized} presentation={presentation} content={content} siteName={siteName} demonstration={demonstration}/></ClientComponentsProvider>;
}
function ArtworkContents({presentation,content,siteName,demonstration,optimized,supplementalContent}:ArtworkDocumentRendererProps){
  const view=useArtworkView();
  const {ArtworkExperience,ArtworkInformation,ArtworkProgress}=useClientComponents();
  for(const section of presentation.sections)assertRenderableSection(section);
  const required=presentation.sections.filter(section=>section.type==="artworkDetails");
  if(required.length!==1)throw new Error("artwork_scene_required");
  const supplements=optimized?supplementalContent:<ArtworkSupplementalSections presentation={presentation} artwork={content.artwork} siteName={siteName} demonstration={demonstration}/>;
  if(view==="lucas-ratton")return <RattonArtworkExperience optimized={optimized} id={required[0]!.id} content={content} supplementalContent={supplements}/>;
  return <ArtworkExperience optimized={optimized} id={required[0]!.id} content={content} InformationView={ArtworkInformation} ProgressView={ArtworkProgress} supplementalContent={supplements}/>;
}
