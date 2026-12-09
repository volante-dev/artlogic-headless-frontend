'use client';
import {runtimeText} from '../../lib/i18n/site-messages';
import {ConsentProvider} from '../privacy/ConsentProvider';
import {Suspense} from 'react';
import {HeaderCommerceBoundary} from './HeaderCommerceBoundary';
import {useHeaderNavigation} from './HeaderNavigationProvider';
import {HeaderNavigationError} from './HeaderNavigationError';
import {EditorialInteractionProvider} from '../editorial/immersive/EditorialInteractionProvider';
import {FormSessionsProvider} from '../forms/FormSessionProvider';
import {SiteLocaleBoundary} from '../SiteLocaleBoundary';
import {SiteThemeProvider} from '../../branding/SiteThemeProvider';
import {ClientComponentsProvider} from '../../clients/ClientComponentsProvider';
import {ArtworkNavigationBoundary} from '../artworks/ArtworkNavigationBoundary';
import {SiteHeader} from '../SiteHeader';
import {SiteFooter} from '../SiteFooter';
import {SiteLogo} from '../SiteLogo';
import {LanguageSelector} from '../LanguageSelector';
import {classifyRoute,localizedPath} from '../../lib/i18n/routes';
import feedbackStyles from '../SiteLoading.module.css';
import fallbackTheme from '../../clients/default/projection.json';
import type {PresentationTheme} from '../../lib/presentation/types';
export function HeaderShell({children,artwork,immersiveEnabled,siteId,mapsKey}:{children:React.ReactNode;artwork?:React.ReactNode;immersiveEnabled:boolean;siteId:string;mapsKey?:string}){
 const {snapshot,status,mainRef,exitVeilRef}=useHeaderNavigation()!,{site,presentation,navigation,article}=snapshot;
 const route=classifyRoute(snapshot.hrefKey.split('?')[0]!,site.policy),query=snapshot.hrefKey.includes('?')?'?'+snapshot.hrefKey.split('?')[1]:'';
 const language=<LanguageSelector policy={site.policy} locale={site.locale} path={route.logicalPath} query={query} label={site.messages['header.languageLabel']}/>;
 const immersive=snapshot.immersive&&route.kind==='home'&&status==='ready';
 const logo=<SiteLogo key={site.logo?.id??'none'} logo={site.logo} siteName={site.siteName} critical={!immersive||!site.whiteLogo}/>;
 const footer=(commerceTracking=snapshot.storeTrackingAvailable)=><SiteFooter mapsKey={mapsKey} commerceTracking={commerceTracking} presentation={presentation} siteName={site.siteName} description={site.description} logo={<SiteLogo logo={site.logo} siteName={site.siteName} deferred/>} languageControl={language}/>;
 return <FormSessionsProvider><EditorialInteractionProvider enabled={immersiveEnabled}><SiteLocaleBoundary siteId={siteId} languagePolicy={site.languagePolicy} runtimeRequired={site.runtimeRequired} contextIdentity={snapshot.requestId} pageIdentity={snapshot.pageIdentity} presentationReleaseId={presentation?.releaseId} homeOptimized={presentation?.homeOptimized} article={article} messages={site.messages} runtime={site.runtime} locale={site.locale} policy={site.policy} profileId={presentation?.profileId??'default'} siteName={site.siteName}><ConsentProvider siteId={siteId}><noscript><a id="editorial-native-link" href="?reader=native">{runtimeText(site.messages,site.locale,'core.readWithoutJavaScript')}</a></noscript><SiteThemeProvider theme={presentation?.theme??fallbackTheme as PresentationTheme} fonts={presentation?.fontFiles??[]} loader={presentation?.loader}><ClientComponentsProvider profileId={presentation?.profileId??'default'}><ArtworkNavigationBoundary artwork={artwork} canonical={children}>
 <SiteHeader masterpieces={snapshot.masterpieces} masterpiecesActive={snapshot.pageKey==="masterpieces"} commerce={snapshot.commerce} storeHref={snapshot.storeAvailable?localizedPath('/store',site.locale,site.policy.defaultLocale):undefined} storeActive={snapshot.pageKey==='store'} navigation={navigation} languageCount={site.policy.locales.length} galeristNavigation={presentation?.galeristNavigation} galeristActive={snapshot.pageKey==='galerist'} immersive={immersive} whiteLogo={site.whiteLogo?<SiteLogo key={site.whiteLogo.id} logo={site.whiteLogo} siteName={site.siteName} critical={immersive}/>:undefined} logo={logo} siteName={site.siteName} locale={site.locale} defaultLocale={site.policy.defaultLocale} messages={site.messages} section={snapshot.section} languageControl={language}/>
 <span ref={exitVeilRef} className={feedbackStyles.exitVeil} data-editorial-exit-veil aria-hidden="true"/>
 <HeaderNavigationError/>
 <main ref={mainRef} id="contenu" data-page-key={snapshot.pageKey} data-header-state={status} tabIndex={-1} inert={status!=='ready'||undefined} aria-busy={status!=='ready'||undefined} style={{visibility:status==='ready'?undefined:'hidden'}}>{children}</main>
 {snapshot.commerce?<Suspense fallback={footer()}><HeaderCommerceBoundary availability={snapshot.commerce} render={value=>footer(value.storeTrackingAvailable)}/></Suspense>:footer()}
 </ArtworkNavigationBoundary></ClientComponentsProvider></SiteThemeProvider></ConsentProvider></SiteLocaleBoundary></EditorialInteractionProvider></FormSessionsProvider>;
}
