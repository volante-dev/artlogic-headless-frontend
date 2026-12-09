import {beginHomeRead} from "./diagnostics";
import "server-only";
import {cache} from "react";
import {headers} from "next/headers";
import {loadConfig,stringValue} from "../config/env";
import {requestLanguagePolicy,isLanguagePolicyChanged} from "../i18n/request-language";
import {readRuntimeLanguagePolicy} from "../i18n/runtime-policy";
import type {RuntimePolicyRead} from "../i18n/runtime-policy-transport";
import {siteContentCatalogueCandidates} from "../api/site-content";
import {PublicApiError} from "../api/client";
import {connection} from "next/server";
export const loadPublicHome=cache(async()=>{
 await connection();
 const config=loadConfig();
 const h=await headers();if(h.get("x-site-path")!=="/"||h.get("x-site-page-key")==="galerist"||h.get("x-site-error")||h.get("x-site-language-unavailable")==="1")return null;
 const optimized=config.PUBLIC_HOME_PREPARED_RENDER_ENABLED==="true",log=beginHomeRead(optimized);
 if(!optimized){log("legacy");return null;}
 const read=async(policyRead:RuntimePolicyRead)=>{
  if(policyRead.kind!=="runtime")throw new PublicApiError(503,"language_policy_unavailable");
  const policy=policyRead.policy,locale=h.get("x-site-locale")??policy.defaultLocale;
  if(!policy.locales.some(l=>l.code===locale))throw new PublicApiError(503,"language_policy_changed");
  const {getPublicHome}=await import("./client");
  const candidates=siteContentCatalogueCandidates();
  for(const catalogue of candidates){
   try{return await getPublicHome({siteId:stringValue(config,"SITE_ID"),profileId:stringValue(config,"SITE_PROFILE"),locale,catalogue,policy,renderTeam:config.PRESENTATION_TEAM_RENDER_ENABLED==="true",renderMasterpieces:config.MASTERPIECES_RENDER_ENABLED==="true"});}
   catch(error){if(catalogue===candidates.at(-1)||!(error instanceof PublicApiError)||error.code!=="capability_unavailable"||!error.details.some(d=>d.field==="catalogue"&&d.reason==="unsupported_catalogue"))throw error;}
  }
  throw new PublicApiError(503,"home_unavailable");
 };
 try{
  let result;try{result=await read(await requestLanguagePolicy());}catch(error){if(!isLanguagePolicyChanged(error))throw error;result=await read(await readRuntimeLanguagePolicy(true));}
  log(result.mode);return result;
 }catch(error){log("unavailable");throw error;}
});
