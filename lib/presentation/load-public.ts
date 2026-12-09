import {loadHomePresentation} from "../home/load-home-presentation";
import "server-only";
import {cache} from "react";
import {connection} from "next/server";
import {headers} from "next/headers";
import {requestRoutingPolicy} from "../i18n/request-language";
import {getPublicPresentation} from "./client";
import type {PageKey,PublicPresentation} from "./types";
import {loadPublicNavigation} from "../navigation/load-public";

// Navigation is bound to the base release, not to either extension. Warm the
// same request-local promise that the header will consume after assembly.
function preloadNavigation(presentation:PublicPresentation){void loadPublicNavigation(presentation.locale,presentation.releaseId).catch(()=>undefined);}

/** Shared by the shell and page so a single request never mixes two publications. */
export const loadPublicPresentation=cache(async()=>{
  await connection();const home=await loadHomePresentation();if(home)return home;const context=await headers(),policy=await requestRoutingPolicy();
  const path=context.get("x-site-path")??"/",requested=context.get("x-site-locale");
  const locale=policy.locales.some(l=>l.code===requested)?requested!:policy.defaultLocale;
  if(context.get("x-site-page-key")==="galerist"){
    const release=context.get("x-site-page-release-id"),canonical=context.get("x-site-page-canonical");
    if(!release||!canonical||!/^[-0-9a-f]{36}$/i.test(release))throw new Error("invalid_page_context");
    const result=await getPublicPresentation("galerist",locale,release,context.get("x-vercel-id")??undefined,true,true,true,preloadNavigation);
    if(result.releaseId!==release||result.pageIdentity?.canonicalPath!==canonical)throw new Error("presentation_release_changed");return result;
  }
  // Legal pages share the contact page's published branding, navigation and footer.
  const pageKey:PageKey=["/legal","/terms","/privacy","/link-in-bio","/masterpieces"].includes(path)||path==='/store'||path.startsWith('/store/')?"contact":path==="/"?"home":(path.startsWith("/artworks/")||path.startsWith("/masterpieces/"))?"artworkDetail":path.startsWith("/publications/")?"publications":path.startsWith("/news/")?"news":path.startsWith("/exhibitions/")?"exhibitions":path.slice(1) as PageKey;
  const brandingOnly=["/legal","/terms","/privacy","/link-in-bio","/masterpieces"].includes(path)||path==="/store"||path.startsWith("/store/")||/^\/(publications|news|exhibitions)\//.test(path);
  return getPublicPresentation(pageKey,locale,undefined,context.get("x-vercel-id")??undefined,true,true,!brandingOnly,preloadNavigation);
});
