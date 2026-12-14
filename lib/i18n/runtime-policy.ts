import 'server-only';
import {loadConfig,stringValue} from '../config/env';
import {RuntimePolicyTransport} from './runtime-policy-transport';
let reader:RuntimePolicyTransport|undefined;
/** Process-local freshness lasts at most five seconds and never extends the origin's lease. */
export async function readRuntimeLanguagePolicy(force=false){
 if(!reader){const config=loadConfig();reader=new RuntimePolicyTransport({siteId:stringValue(config,'SITE_ID'),cacheOrigin:typeof config.SITE_LANGUAGES_POLICY_CACHE_ORIGIN==='string'?config.SITE_LANGUAGES_POLICY_CACHE_ORIGIN:stringValue(config,'SITE_ORIGIN'),backendOrigin:stringValue(config,'BACKEND_URL'),allowLoopbackHttp:config.DATA_MODE==='mock'&&config.DEPLOYMENT_ENV==='test',fetch:(...args)=>fetch(...args)});}
 return reader.read(force);
}

/** For an admitted artwork route, read the authority with the request deadline. */
export async function readArtworkLanguagePolicy(signal:AbortSignal):Promise<import('./runtime-policy-transport').RuntimePolicyRead>{
 const {boundedPolicyBody}=await import('./runtime-policy-transport');
 const {decodeLanguagePolicy,languageLeaseRemaining}=await import('./language-policy-protocol');
 const config=loadConfig(),started=performance.now();
 try{
  const response=await fetch(new URL('/v1/public/languages/policy',stringValue(config,'BACKEND_URL')),{headers:{Accept:'application/json','Cache-Control':'no-cache'},cache:'no-store',credentials:'omit',redirect:'error',signal});
  if(!response.ok||response.headers.has('set-cookie')||!response.headers.get('content-type')?.includes('application/json')){
   await response.body?.cancel();
   return {kind:'unavailable',reason:'unavailable'};
  }
  const policy=decodeLanguagePolicy(JSON.parse(await boundedPolicyBody(response)),stringValue(config,'SITE_ID'));
  const remainingMs=languageLeaseRemaining(policy,response.headers,performance.now()-started);
  return remainingMs>0?{kind:'runtime',policy,remainingMs}:{kind:'unavailable',reason:'expired'};
 }catch{return {kind:'unavailable',reason:'unavailable'};}
}
