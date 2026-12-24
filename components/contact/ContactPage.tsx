import {loadMasterpiece} from '../../lib/masterpieces/server';
import type {PublicContactArtwork} from '../../lib/contact/types';
import {loadHeaderRouteContext} from "../../lib/header/load-route-context";
import {HeaderRouteCommit} from "../header/HeaderRouteCommit";
import {loadConfig} from "../../lib/config/env";
import {readContactConfiguration,readContactArtwork} from "../../lib/contact/server";
import {loadPublicPresentation} from "../../lib/presentation/load-public";
import {loadSiteContent} from "../../lib/i18n/load-site-content";
import {PageRenderer} from "../../page-composer/PageRenderer";
import {ClientComponentsProvider} from "../../clients/ClientComponentsProvider";
import {ContactForm} from "./ContactForm";
import {randomUUID} from "node:crypto";
import {OriginFreshnessBeacon} from "../artworks/OriginFreshnessBeacon";
import {contactFormReference} from "../../lib/forms/contact-compatibility.generated";
import {ContactFormsIntro} from "./ContactFormsIntro";
import {hasRuntimeModule} from "../../lib/i18n/site-messages";
import {hasAuthorizedInstagram} from "../instagram-strip/feed-state";
export async function ContactPage({searchParams}:{searchParams?:Promise<{artwork?:string|string[];masterpiece?:string|string[]}>}={}){
 const config=loadConfig(),cutover=config.FORMS_ENABLED==="true"&&config.FORMS_CONTACT_CUTOVER==="true";
 // Without a presentation, the legacy path remains available only before cutover.
 const [configuration,site,published]=await Promise.all([cutover?Promise.resolve(null):readContactConfiguration(),loadSiteContent(),loadPublicPresentation().catch(()=>undefined)]);let presentation=published;
 const query=await(searchParams??Promise.resolve({artwork:undefined,masterpiece:undefined})),id=query.artwork,baseArtwork=typeof id==="string"?await readContactArtwork(id,site.locale,site.policy.defaultLocale,site.messages["artwork.untitled"]):null;
 let artwork:PublicContactArtwork|null=baseArtwork;
 const reference=query.masterpiece;let similarUnavailable=false;
 if(reference!==undefined){artwork=null;similarUnavailable=true;if(typeof reference==='string'&&!id)try{const d=await loadMasterpiece(reference,site.locale),url=new URL(d.publicAddress.canonicalPath,site.siteOrigin).href,title=d.title??site.messages['artwork.untitled'],replace=(text:string)=>text.replaceAll('{title}',title).replaceAll('{url}',url);if(d.copy.similarSubject&&d.copy.similarMessage){artwork={id:d.id,title,url,artist:d.artist,year:d.year,medium:d.medium,dimensions:d.dimensions,photo:d.media[0]??null,inquiryCopy:{subject:replace(d.copy.similarSubject).slice(0,160),message:replace(d.copy.similarMessage)}};similarUnavailable=false;}}catch{/* An invalid or unpublished patrimonial context must not become a catalogue lookup. */}}
 if(cutover){
  let reference;try{if(presentation)reference=contactFormReference(presentation.sections);}catch{/* Invalid page configuration must not fall back to SMTP. */}
  const unavailable=similarUnavailable||id!==undefined&&!artwork,closed=!presentation||!reference;
  return <ClientComponentsProvider profileId={presentation?.profileId??"default"}><ContactFormsIntro artwork={artwork} unavailable={unavailable} closed={closed}/>{presentation&&reference&&!unavailable&&<PageRenderer presentation={presentation} includeContactForm={false} includePageTitle={false} contactStrategy="forms" formArtworkId={artwork?.inquiryCopy?undefined:artwork?.id} data={artwork?{contactArtwork:artwork}:undefined} siteName={site.siteName} demonstration={config.DATA_MODE==="mock"}/>}<OriginFreshnessBeacon nonce={randomUUID()}/><HeaderRouteCommit snapshot={await loadHeaderRouteContext()}/></ClientComponentsProvider>;
 }
 if(presentation)presentation={...presentation,sections:presentation.sections.filter(section=>section.type!=="form"&&section.type!=="formImage")};
 const sections=presentation?.sections.length??0,instagram=presentation?.instagramExtension;
 const strip=Boolean(instagram?.placements.length&&hasRuntimeModule(site.messages,site.locale,"instagram_strip")&&hasAuthorizedInstagram(instagram));
 return <ClientComponentsProvider profileId={presentation?.profileId??"default"}>{presentation&&(sections>0||strip)&&<PageRenderer includeContactForm={false} includePageTitle={sections>0} contactStrategy="legacy" presentation={presentation} siteName={site.siteName} demonstration={loadConfig().DATA_MODE==="mock"}/>}<ContactForm artwork={artwork} contextUnavailable={similarUnavailable||id!==undefined&&!artwork} configuration={configuration} mode={loadConfig().DATA_MODE==="mock"?"captured":"live"} headingLevel={sections>0?"h2":"h1"}/><OriginFreshnessBeacon nonce={randomUUID()}/><HeaderRouteCommit snapshot={await loadHeaderRouteContext()}/></ClientComponentsProvider>;
}
