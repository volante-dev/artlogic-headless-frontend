import {loadPublicHome} from "../home/load-public-home";
import {homeTeamLeads} from "../home/dynamic-slots";
import {loadMasterpiecesLink} from '../masterpieces/server';
import {hasRuntimeModule} from '../i18n/site-messages';
import {authorizedItems} from '../../components/instagram-strip/feed-state';
import 'server-only';
import {cache} from 'react';
import {randomUUID} from 'node:crypto';
import {headers} from 'next/headers';
import {loadSiteContent} from '../i18n/load-site-content';
import {loadPublicPresentation} from '../presentation/load-public';
import {loadPublicNavigation} from '../navigation/load-public';
import {loadPublicArticle} from '../editorial/load-article';
import {localizedPath,sections,type Section} from '../i18n/routes';
import type {HeaderCommerceAvailability,HeaderRouteSnapshot} from './navigation-state';
import {loadConfig} from '../config/env';
import {loadStoreCapabilities} from '../commerce/catalog';
// Stream secondary links independently; a Store outage must not delay public pages.
const loadHeaderCommerce=cache(async(locale:string):Promise<HeaderCommerceAvailability>=>{
 const config=loadConfig();try{const store=await loadStoreCapabilities(locale),storeAvailable=config.COMMERCE_ENABLED==='true'&&store.enabled;return {storeAvailable,storeTrackingAvailable:store.trackingAvailable||storeAvailable};}
 catch{return {storeAvailable:false,storeTrackingAvailable:false};}
});
export const loadHeaderRouteContext=cache(async():Promise<HeaderRouteSnapshot>=>{
 const context=await headers(),path=context.get('x-site-path')??'/',section=context.get('x-site-section');
 const artwork=/^\/artworks\/([a-z0-9-]{1,113})$/i.exec(path);
 if(artwork&&loadConfig().PUBLIC_ARTWORK_DOCUMENT_RENDER_ENABLED==="true"){
  const site=await loadSiteContent();
  const {loadOptimizedArtworkDocument}=await import('../artworks/artwork-document-server');
  const document=site.contentUnavailable?null:await loadOptimizedArtworkDocument(artwork[1]!,site.locale).catch(()=>null);
  return {version:1,requestId:randomUUID(),scope:'public',site,locale:site.locale,hrefKey:localizedPath(path,site.locale,site.policy.defaultLocale)+(context.get('x-site-query')??''),pageKey:'artworkDetail',section:'artworks',immersive:false,status:'ready',presentation:document?.presentation};
 }
 const [site,presentationRead]=await Promise.all([loadSiteContent(),context.get('x-site-error')==='page'?Promise.resolve(null):loadPublicPresentation().catch(()=>null)]);
 const result:HeaderRouteSnapshot={version:1,requestId:randomUUID(),scope:'public',site,locale:site.locale,hrefKey:localizedPath(path,site.locale,site.policy.defaultLocale)+(context.get('x-site-query')??''),pageKey:'unknown',section:sections.includes(section as Section)?section as Section:null,immersive:false,status:'ready'};

 if(site.contentUnavailable){result.status='unavailable';return result;}
 const config=loadConfig();if(hasRuntimeModule(site.messages,site.locale,'store')&&context.get('x-site-language-unavailable')!=='1'&&(config.COMMERCE_ENABLED==='true'||config.COMMERCE_SERVICE_KEY))result.commerce=loadHeaderCommerce(site.locale);
 if(context.get('x-site-error')==='page'){result.status=context.get('x-site-page-status')==='404'?'not-found':'unavailable';return result;}
 try{
  const presentation=presentationRead;if(!presentation)throw new Error('presentation_unavailable');result.presentation=presentation;result.pageKey=presentation.pageKey;result.pageIdentity=presentation.pageIdentity;
  const [navigation,article]=await Promise.all([(presentation.homeOptimized?loadPublicHome().then(home=>{if(!home)throw Error("home_unavailable");return home.navigation;}):loadPublicNavigation(site.locale,presentation.releaseId)),context.get('x-site-article-id')&&!context.get('x-site-error')?loadPublicArticle():Promise.resolve(null)]);result.navigation=navigation;if(navigation.schemaVersion===1)result.masterpieces=loadMasterpiecesLink(site.locale,site.policy.defaultLocale);
  result.hrefKey=(presentation.pageIdentity?.canonicalPath??localizedPath(path,site.locale,site.policy.defaultLocale))+(context.get('x-site-query')??'');
  if(article){result.article={id:article.id,alternatePaths:article.alternatePaths};}
  if(['/legal','/terms','/privacy'].includes(path))result.pageKey='legal';
  const stripLeads=presentation.instagramExtension?.placements.some(p=>p.afterSectionId===null)&&hasRuntimeModule(site.messages,site.locale,'instagram_strip')&&authorizedItems(presentation.instagramExtension,Date.now()).length>0;
  result.immersive=!stripLeads&&(!presentation.homeOptimized||!homeTeamLeads(presentation,authorizedItems(presentation.instagramExtension,Date.now()).length>0))&&presentation.pageKey==='home'&&(!presentation.sections.length||presentation.sections[0]?.type==='heroMedia'&&presentation.sections[0].variant==='immersive');
  if(path==='/masterpieces'){result.pageKey='masterpieces';result.immersive=false;}
  if(path==='/link-in-bio'&&context.get('x-site-page-key')!=='galerist'||path==='/store'||path.startsWith('/store/')||['/legal','/terms','/privacy'].includes(path)){
   result.pageKey=path==='/link-in-bio'?'link-in-bio':path.startsWith('/store')?'store':'legal';result.immersive=false;result.hrefKey=localizedPath(path,site.locale,site.policy.defaultLocale)+(context.get('x-site-query')??'');delete result.pageIdentity;
  }
 }catch{result.status='unavailable';delete result.presentation;delete result.navigation;delete result.pageIdentity;delete result.article;}
 return result;
});
