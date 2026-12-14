import {loadPublicHome} from "../home/load-public-home";
import {requestLanguagePolicy,requestRoutingPolicy} from './request-language';
import "server-only";
import {cache} from "react";
import {connection} from "next/server";
import {headers} from "next/headers";
import {createHash} from "node:crypto";
import {loadConfig,stringValue,configuredLocalePolicy,canonicalJson} from "../config/env";
import {getSiteContent,type SiteContent} from "../api/site-content";
import {initialMessages,messageRegistry} from "./messages.generated";
import {runtimeText,legacyRuntimeMessages} from "./site-messages";
function fallbackMessages(locale:string){if(!messageRegistry.messages.every(message=>Object.hasOwn(message.initial,locale)))throw new Error("language_content_unavailable");return legacyRuntimeMessages(initialMessages(locale,locale),locale);}
export type LoadedSiteContent=SiteContent&{contentUnavailable:boolean;siteName:string;siteOrigin:string;description:string;runtimeRequired?:boolean};
export const loadSiteContent=cache(async():Promise<LoadedSiteContent>=>{
  await connection();
  const context=await headers(),configForArtwork=loadConfig();
  const match=/^\/artworks\/([a-z0-9-]{1,113})$/i.exec(context.get('x-site-path')??'');
  if(match&&configForArtwork.PUBLIC_ARTWORK_DOCUMENT_RENDER_ENABLED==="true"){
   const siteName=stringValue(configForArtwork,"SITE_NAME"),siteOrigin=stringValue(configForArtwork,"SITE_ORIGIN"),description=stringValue(configForArtwork,"SITE_DESCRIPTION");
   const configured=configuredLocalePolicy(configForArtwork);
   const requested=context.get('x-site-locale')??configured.defaultLocale;
   try{
    const {loadOptimizedArtworkDocument}=await import('../artworks/artwork-document-server');
    const document=await loadOptimizedArtworkDocument(match[1]!,requested);
    if(document)return {...document.content,siteName,siteOrigin,description,contentUnavailable:false,runtimeRequired:true};
   }catch{/* Only the local error shell consumes bootstrap copy. */}
   const locale=configured.locales.some(l=>l.code===requested)?requested:configured.defaultLocale;
   return {revision:1,locale,policy:{...configured,fingerprint:createHash("sha256").update(canonicalJson(configured)).digest("hex")},messages:fallbackMessages(locale),logo:null,siteName,siteOrigin,description,contentUnavailable:true,runtimeRequired:false};
  }
  const home=await loadPublicHome();
  const config=loadConfig();if(home){const content=home.content,locale=content.locale;return {...content,contentUnavailable:false,runtimeRequired:true,siteName:stringValue(config,"SITE_NAME"),siteOrigin:stringValue(config,"SITE_ORIGIN"),description:locale===content.policy.defaultLocale?stringValue(config,"SITE_DESCRIPTION"):runtimeText(content.messages,locale,"seo.section.home",{siteName:stringValue(config,"SITE_NAME")})};}
  const read=await requestLanguagePolicy(),legacy=configuredLocalePolicy(config),unavailable=(await headers()).get('x-site-language-unavailable')==='1',policy=unavailable?{defaultLocale:legacy.defaultLocale,locales:legacy.locales.filter(value=>value.code===legacy.defaultLocale)}:await requestRoutingPolicy(),requested=(await headers()).get("x-site-locale");
  const locale=policy.locales.some(l=>l.code===requested)?requested!:policy.defaultLocale;
  const fingerprint=unavailable?createHash("sha256").update(canonicalJson({...legacy,catalogue:messageRegistry}),"utf8").digest("hex"):"";
  if((await headers()).get('x-site-language-unavailable')==='1')return {revision:1,locale:policy.defaultLocale,policy:{defaultLocale:policy.defaultLocale,locales:policy.locales.filter(value=>value.code===policy.defaultLocale),fingerprint},messages:fallbackMessages(policy.defaultLocale),logo:null,contentUnavailable:true,siteName:stringValue(config,'SITE_NAME'),siteOrigin:stringValue(config,'SITE_ORIGIN'),description:stringValue(config,'SITE_DESCRIPTION'),runtimeRequired:true};
  if(read.kind==='unavailable')throw new Error('language_policy_unavailable');
  const content=await getSiteContent(locale);
  if(content.policy.defaultLocale!==policy.defaultLocale)throw new Error('site_content_configuration_mismatch');
  return {...content,contentUnavailable:false,runtimeRequired:true,siteName:stringValue(config,"SITE_NAME"),siteOrigin:stringValue(config,"SITE_ORIGIN"),description:locale===policy.defaultLocale?stringValue(config,"SITE_DESCRIPTION"):runtimeText(content.messages,locale,"seo.section.home",{siteName:stringValue(config,"SITE_NAME")})};
});
