import type {Meta,StoryObj} from "@storybook/nextjs-vite";
import {InstagramStrip} from "./InstagramStrip";
import {InstagramFeedProvider} from "../components/instagram-strip/InstagramFeedProvider";
import {instagramFixture} from "../tests/fixtures/instagram-strip";
import {useSiteContent,SiteContentProvider} from "../components/SiteContentProvider";
import {useMemo} from "react";
import {runtimeMessageInitialValues} from "../lib/i18n/runtime-initials.generated";
function StripStory({count=15,preview=false,degraded=false,manual=false,scroll=false,deferImages=false}:{count:number;preview?:boolean;degraded?:boolean;manual?:boolean;scroll?:boolean;deferImages?:boolean}){
 const site=useSiteContent();
 const projection=useMemo(()=>{const fixture=instagramFixture(count);fixture.locale=site.locale;
  for(const [i,item] of fixture.feed!.items.entries())for(const image of item.image.variants)image.url=["/demo/gallery/limestone.png","/demo/gallery/bowl.png","/demo/gallery/glass-full.png","/demo/gallery/glass-detail.png","/demo/gallery-mobile/main.webp","/demo/gallery-mobile/view-2.webp"][i%6]!;
  if(degraded&&fixture.feed)fixture.feed.state="degraded";
  return preview?{...fixture,scope:"preview" as const,snapshotId:fixture.releaseId,revision:"fixture",source:null}:fixture;
 },[count,preview,degraded,site.locale]);
 const messages={...site.messages,...runtimeMessageInitialValues[site.locale==="en"?"en":"fr"]};
 return <SiteContentProvider messages={messages} locale={site.locale} locales={site.locales} defaultLocale={site.defaultLocale} scope={preview?"preview":"public"}><InstagramFeedProvider projection={projection} revalidate={false}>{scroll&&<div style={{height:deferImages?"200vh":"150vh"}} aria-hidden="true"/>}<InstagramStrip placement={projection.placements[0]!} manual={manual} deferImages={deferImages}/>{scroll&&<div style={{height:"100vh"}} aria-hidden="true"/>}</InstagramFeedProvider></SiteContentProvider>;
}
const meta={title:"Sections/InstagramStrip",component:StripStory,args:{count:15},parameters:{layout:"fullscreen"}} satisfies Meta<typeof StripStory>;
export default meta;
type Story=StoryObj<typeof meta>;
export const Complete:Story={};
export const Few:Story={args:{count:7}};
export const Single:Story={args:{count:1}};
export const Empty:Story={args:{count:0}};
export const ReducedMotion:Story={args:{manual:true}};
export const PreviewEmpty:Story={args:{count:0,preview:true}};
export const Degraded:Story={args:{count:14,degraded:true}};

export const ScrollEntrance:Story={args:{scroll:true}};
export const DeferredBelowFold:Story={args:{scroll:true,deferImages:true}};


import {PageRenderer} from "../page-composer/PageRenderer";
import {manifestFingerprints} from "../clients/manifests/fingerprints.generated";
import type {PublicPresentation} from "../lib/presentation/types";
function RecoveryStory({unavailable=false}:{unavailable?:boolean}){
 const site=useSiteContent(),projection=instagramFixture();projection.locale=site.locale;
 const presentation={schemaVersion:1,releaseId:projection.releaseId,profileId:"default",manifestFingerprint:manifestFingerprints.default,pageKey:"home",locale:site.locale,
  sections:[{id:"00000000-0000-4000-8000-000000000099",schemaVersion:1,type:"text",variant:"narrow",props:{heading:"Contenu de la page",body:"Le contenu principal reste monté pendant la récupération du bandeau."}}],
  instagramExtension:unavailable?{...projection,feed:{state:"unavailable",sourceEpoch:null,revision:null,verifiedAt:null,validUntil:null,items:[]}}:null} as PublicPresentation;
 const messages={...site.messages,...runtimeMessageInitialValues[site.locale==="en"?"en":"fr"]};
 return <SiteContentProvider messages={messages} locale={site.locale} locales={site.locales} defaultLocale={site.defaultLocale} scope="public"><PageRenderer presentation={presentation} siteName="Galerie de démonstration" includeContactForm={false} applyTranslation={false}/></SiteContentProvider>;
}
export const InitialReadRecovery:Story={render:()=> <RecoveryStory/>};
export const EmptyFeedRecovery:Story={render:()=> <RecoveryStory unavailable/>};
