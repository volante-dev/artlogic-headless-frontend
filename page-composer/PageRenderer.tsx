"use client";
import {hasRuntimeModule} from "../lib/i18n/site-messages";
import {Fragment} from "react";
import {SectionMediaPriority} from "../lib/media/SectionMediaPriority";
import {OurTeam} from "../sections/OurTeam";
import {InstagramStrip} from "../sections/InstagramStrip";
import {InstagramFeedProvider,instagramProjectionIdentity,useInstagramFeed} from "../components/instagram-strip/InstagramFeedProvider";
import {instagramSlot,instagramSlots,instagramTeamHint} from "../lib/presentation/instagram-placement";
import {teamInsertionIndex} from "../lib/presentation/team-placement";
import {teamMessages} from "../lib/presentation/team-messages";
import {selectPresentation} from "../lib/presentation/select-presentation";
import {contactFormReference} from "../lib/forms/contact-compatibility.generated";
import {FormOwnerProvider} from "../lib/forms/execution";
import {ArtworkDocumentRenderer} from "./ArtworkDocumentRenderer";
import {ContactExecutionProvider} from "../lib/contact/execution";
import {ContactForm} from "../components/contact/ContactForm";
import {ContactArtworkSection} from "../components/contact/ContactArtworkSection";
import type {ContactConfiguration,ContactExecutionMode} from "../lib/contact/types";
import {createElement} from "react";
import type {ComponentType} from "react";
import type {PublicPresentation,PresentationSection} from "../lib/presentation/types";
import type {SectionContext,PageData} from "../sections/types";
import {useSiteContent} from "../components/SiteContentProvider";
import {Typography} from "../components/ui/Typography";
import {sectionRegistry,assertRenderableSection} from "./registry";
import {manifestFingerprints} from "../clients/manifests/fingerprints.generated";
import {HeroMedia} from "../sections/HeroMedia";
import {ClientComponentsProvider} from "../clients/ClientComponentsProvider";
import styles from "../sections/Sections.module.css";
import {useSiteLocale} from "../components/SiteLocaleBoundary";
export interface PageRendererProps {presentation:Omit<PublicPresentation,"releaseId">;siteName:string;demonstration?:boolean;data?:PageData;contactMode?:ContactExecutionMode;contactConfiguration?:ContactConfiguration|null;includeContactForm?:boolean;applyTranslation?:boolean;includePageTitle?:boolean;formArtworkId?:string;contactStrategy?:"legacy"|"forms";instagramSupplementalAnchor?:string}
export function PageRenderer({presentation,siteName,demonstration=false,data,contactMode="live",contactConfiguration=null,includeContactForm=true,applyTranslation=true,includePageTitle=true,formArtworkId,contactStrategy,instagramSupplementalAnchor}:PageRendererProps){
  const translated=useSiteLocale()?.translation?.presentation;
  if(applyTranslation)presentation=selectPresentation(presentation,translated);
  if(presentation.pageKey==="contact"&&contactStrategy==="legacy")presentation={...presentation,sections:presentation.sections.filter(section=>section.type!=="form"&&section.type!=="formImage")};
  return <FormOwnerProvider owner={presentation.pageKey==="artworkDetail"&&data?.artwork?{ownerType:"artwork",ownerId:data.artwork.id}:{ownerType:"page",ownerId:presentation.pageKey,...(presentation.pageKey==="contact"&&formArtworkId?{artworkId:formArtworkId,...(data?.contactArtwork?{inquiryArtwork:data.contactArtwork}:{})}:{})}}><ContactExecutionProvider mode={contactMode}><ClientComponentsProvider profileId={presentation.profileId}>{presentation.pageKey==="artworkDetail"&&data?.artworkContent?<ArtworkDocumentRenderer presentation={presentation} content={data.artworkContent} siteName={siteName} demonstration={demonstration}/>:<PageContents presentation={presentation} siteName={siteName} demonstration={demonstration} data={data} contactMode={contactMode} contactConfiguration={contactConfiguration} includeContactForm={includeContactForm} includePageTitle={includePageTitle} contactStrategy={contactStrategy} instagramSupplementalAnchor={instagramSupplementalAnchor}/>}</ClientComponentsProvider></ContactExecutionProvider></FormOwnerProvider>;
}
function PageContents(props:PageRendererProps){
  const {presentation}=props,{messages,scope,locale}=useSiteContent(),ig=presentation.instagramExtension;
  if(!hasRuntimeModule(messages,locale,"instagram_strip"))return <CorePageContents {...props}/>;
  // Null means a transient sidecar failure; undefined means disabled/unsupported.
  // Keep the core mounted while obtaining an explicit placement for its release.
  if(ig===null&&scope==="public"&&"releaseId" in presentation&&typeof presentation.releaseId==="string"){
    const pending={schemaVersion:1 as const,scope:"public" as const,releaseId:presentation.releaseId,pageKey:presentation.pageKey,locale:presentation.locale,placements:[],resolvedTeamPlacement:null,feed:null};
    return <InstagramFeedProvider key={instagramProjectionIdentity(pending)} projection={pending} initialRecovery><CorePageContents {...props}/></InstagramFeedProvider>;
  }
  if(!ig||!ig.placements.length||ig.scope!==scope||ig.pageKey!==presentation.pageKey||ig.locale!==presentation.locale)return <CorePageContents {...props}/>;
  const placements=ig.placements.filter(p=>instagramSlot(presentation.sections,p,props.instagramSupplementalAnchor)!==null);
  if(!placements.length)return <CorePageContents {...props}/>;
  return <InstagramFeedProvider key={instagramProjectionIdentity(ig)} projection={{...ig,placements}} initialRecovery={presentation.homeDeferredInstagram} boundedInitial={presentation.homeDeferredInstagram} lockLeading={presentation.homeCriticalInstagram}><CorePageContents {...props}/></InstagramFeedProvider>;
}
function CorePageContents({presentation,siteName,demonstration=false,data,contactMode="live",contactConfiguration=null,includeContactForm=true,includePageTitle=true,contactStrategy,instagramSupplementalAnchor}:PageRendererProps){
  const {messages,scope,locale}=useSiteContent(),{pageKey,sections}=presentation;
  const ig=useInstagramFeed(),activePlacements=ig?.projection.placements.filter(p=>instagramSlot(sections,p,instagramSupplementalAnchor)!==null)??[],effectiveIG=Boolean(ig&&activePlacements.length&&(scope==="preview"||ig.items.length));
  const extension=presentation.teamExtension?.pageKey===pageKey&&presentation.teamExtension.locale===presentation.locale?presentation.teamExtension:null;
  const diagnostic=scope==="preview"&&extension&&"diagnostic" in extension?extension.diagnostic:null;
  const placement=extension?.section??diagnostic,hint=effectiveIG?ig?.projection.resolvedTeamPlacement:null;
  const teamId=extension?.section?.id??diagnostic?.placementId;
  const resolvedHint=instagramTeamHint(sections,hint,teamId,instagramSupplementalAnchor);
  const resolved=resolvedHint&&placement?{...placement,afterSectionId:resolvedHint.afterSectionId}:placement;
  const insertion=resolved?teamInsertionIndex(sections,resolved):-1;
  const teamNode=extension?.section?<OurTeam section={extension.section}/>:diagnostic&&hasRuntimeModule(messages,locale,'team')?<section className={styles.section} data-team-diagnostic="team_empty"><p role="status">{teamMessages(locale,messages).empty}</p></section>:null;
  let contactReference:ReturnType<typeof contactFormReference>|undefined;
  if(pageKey==="contact"&&contactStrategy==="forms")try{contactReference=contactFormReference(sections);}catch{return <section className={styles.section}><p role="alert">{messages["contact.disabled"]}</p></section>;}
  if(presentation.schemaVersion!==1||presentation.manifestFingerprint!==manifestFingerprints[presentation.profileId as keyof typeof manifestFingerprints])throw new Error("unsupported_presentation_profile");
  for(const section of sections)assertRenderableSection(section);
  if(!sections.length&&pageKey==="home"&&!teamNode&&!effectiveIG)return <HeroMedia section={{id:"home-fallback",type:"heroMedia",schemaVersion:1,variant:"immersive",props:{heading:siteName}}} siteName={siteName}/>;
  const defer=(index:number)=>scope==="public"&&pageKey==="home"&&Boolean(presentation.homeOptimized)&&index>0;
  const slot=(index:number)=>{
    const pending=Boolean(presentation.homeDeferredInstagram&&!effectiveIG);
    const {before,after}=instagramSlots(sections,effectiveIG||pending?activePlacements:[],index,instagramSupplementalAnchor);
    const strip=(p:(typeof activePlacements)[number])=>pending?<span key={p.id} aria-hidden="true" data-home-instagram-pending={p.id} style={{display:"block",height:0}}/>:<InstagramStrip key={p.id} placement={p} deferImages={defer(index)}/>;
    return <>{before.map(strip)}{index===insertion&&<SectionMediaPriority deferred={defer(index)}>{teamNode}</SectionMediaPriority>}{after.map(strip)}</>;
  };
  const business=!includePageTitle||pageKey==="artworks"||pageKey==="artworkDetail"||pageKey==="galerist",firstTitle=sections.find(s=>s.type==="heroMedia"||("heading" in s.props&&Boolean(s.props.heading)));
  return <>{pageKey==="galerist"&&includePageTitle&&<div className={styles.section}><Typography variant="h1">{presentation.pageIdentity?.name||"Le galeriste"}</Typography></div>}{!business&&!firstTitle&&!(pageKey==="contact"&&includeContactForm&&sections.length===0)&&<div className={styles.section}><Typography variant="h1">{messages[`page.${pageKey as "home"|"news"|"artworks"|"exhibitions"|"publications"|"expertise"|"contact"}.title`]}</Typography>{!sections.length&&!teamNode&&!effectiveIG&&pageKey!=="home"&&<Typography>{messages[`page.${pageKey as "news"|"exhibitions"|"publications"|"expertise"|"contact"}.empty`]}</Typography>}</div>}
    {sections.map((section,index)=>{
      const before=slot(index);
      if(data?.contactArtwork&&section.id===contactReference?.blockId&&(section.type==="form"||section.type==="formImage"))return <Fragment key={section.id}>{before}<ContactArtworkSection section={section} artwork={data.contactArtwork}/></Fragment>;
      // Correlation was checked above; the mapped registry gives each view its exact union member.
      const View=sectionRegistry[section.type] as ComponentType<{section:PresentationSection}&SectionContext>;
      return <Fragment key={section.id}>{before}<SectionMediaPriority deferred={defer(index)}>{createElement(View,{section,pageKey,headingLevel:!business&&section.id===firstTitle?.id?"h1":"h2",siteName,demonstration,data,prioritizeHeroPoster:Boolean(presentation.homeOptimized&&pageKey==="home"&&index===0),exploreTarget:sections[index+1]?.id})}</SectionMediaPriority></Fragment>;
    })}
    {slot(sections.length)}
    {includeContactForm&&pageKey==="contact"&&<ContactForm configuration={contactConfiguration} mode={contactMode} headingLevel={sections.length?"h2":"h1"}/>}
  </>;
}
