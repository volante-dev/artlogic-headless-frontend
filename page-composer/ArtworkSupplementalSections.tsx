"use client";

import dynamic from "next/dynamic";
import {useContactExecutionMode} from "../lib/contact/execution";
import type {PublicPresentation} from "../lib/presentation/types";
import type {ArtworkContent} from "../components/artworks/ArtworkInformation";

const PageRenderer=dynamic(()=>import("./PageRenderer").then(module=>module.PageRenderer));

export function ArtworkSupplementalSections({presentation,artwork,siteName,demonstration}:{
 presentation:Omit<PublicPresentation,"releaseId">&{releaseId?:string};artwork:ArtworkContent["artwork"];siteName:string;demonstration?:boolean
}){
 const contactMode=useContactExecutionMode("live");
 const required=presentation.sections.find(section=>section.type==="artworkDetails");
 if(!required)return null;
 const sections=presentation.sections.filter(section=>section.type!=="artworkDetails");
 const extension=presentation.teamExtension;
 const anchor=(section:{afterSectionId:string|null})=>section.afterSectionId===required.id?null:section.afterSectionId;
 const teamExtension=extension?{
  ...extension,
  section:extension.section?{...extension.section,afterSectionId:anchor(extension.section)}:null,
  ...("diagnostic" in extension?{diagnostic:extension.diagnostic?{...extension.diagnostic,afterSectionId:anchor(extension.diagnostic)}:null}:{})
 }:undefined;
 if(!sections.length&&!teamExtension?.section&&!(teamExtension&&"diagnostic" in teamExtension&&teamExtension.diagnostic)&&!presentation.instagramExtension?.placements.length)return null;
 return <PageRenderer presentation={{...presentation,sections,teamExtension}} data={{artwork}} siteName={siteName} demonstration={demonstration} includeContactForm={false} contactMode={contactMode} applyTranslation={false} instagramSupplementalAnchor={required.id}/>;
}
