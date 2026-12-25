// Exercise the existing V0 diagnostic/timeout path with an explicitly admitted legacy request.
vi.mock('../../lib/i18n/request-language',()=>({languageBusinessHeaders:async()=>({})}));
import {beforeEach,afterEach,it,expect,vi} from 'vitest';
vi.mock('server-only',()=>({}));
vi.mock('../../lib/config/env',()=>({loadConfig:()=>({BACKEND_URL:'https://api.test',PUBLIC_PAGE_REQUEST_TIMEOUT_MS:45000,SITE_PROFILE:'default'}),stringValue:(c:Record<string,string>,k:string)=>c[k],numberValue:(c:Record<string,number>,k:string)=>c[k]}));
vi.mock('../../lib/presentation/validate-response',()=>({validatePublicPresentation:(value:unknown)=>{if(!(value as {valid?:boolean}).valid)throw Error('private body and credentials');return value;},validatePresentationAddress:(v:unknown)=>v}));
import {getPresentationAddress,getPublicGaleristPresentation,getPublicPresentation} from '../../lib/presentation/client';
const artworkAddresses={schemaVersion:1,mode:'active',addressRevision:'1',contextRevision:'ctx.1',items:[]};
let info:ReturnType<typeof vi.spyOn>,error:ReturnType<typeof vi.spyOn>;
beforeEach(()=>{info=vi.spyOn(console,'info').mockImplementation(()=>{});error=vi.spyOn(console,'error').mockImplementation(()=>{});});
afterEach(()=>vi.restoreAllMocks());
it('correlates a fresh read with the server-owned API identifier and preserves freshness',async()=>{
 const fetch=vi.spyOn(globalThis,'fetch').mockResolvedValue(Response.json({valid:true,artworkAddresses:{schemaVersion:1,mode:'active',addressRevision:'1',contextRevision:'ctx.1',items:[]}},{headers:{'x-request-id':'11111111-1111-4111-8111-111111111111','x-api-instance-id':'instance-test','x-api-initialization-id':'initialization-test'}}));
 await getPublicPresentation('home','fr',undefined,'dub1::test-render');
 const start=JSON.parse(String(info.mock.calls[0]![0])),end=JSON.parse(String(info.mock.calls[1]![0]));expect(start.phase).toBe('start');expect(end).toMatchObject({phase:'complete',readId:start.readId,renderId:'dub1::test-render',apiRequestId:'11111111-1111-4111-8111-111111111111',apiInstanceId:'instance-test',apiInitializationId:'initialization-test'});
 for(const field of ['headersMs','bodyMs','jsonMs','validationMs'])expect(end[field]).toBeGreaterThanOrEqual(0);
 expect(fetch).toHaveBeenCalledTimes(1);
 expect(fetch.mock.calls[0]![1]).toMatchObject({cache:'default',next:{revalidate:0},redirect:'error',headers:{'X-Artwork-Address-Contract':'1','X-Presentation-Read-Id':start.readId}});
});
it('distinguishes timeout, HTTP refusal, malformed JSON and invalid schema without logging payloads',async()=>{
 const fetch=vi.spyOn(globalThis,'fetch');
 const cases=[{phase:'fetch',apply:()=>fetch.mockRejectedValueOnce(new DOMException('https://private:credential@host','TimeoutError'))},{phase:'http',apply:()=>fetch.mockResolvedValueOnce(new Response('secret upstream',{status:503}))},{phase:'json',apply:()=>fetch.mockResolvedValueOnce(new Response('secret malformed'))},{phase:'validation',apply:()=>fetch.mockResolvedValueOnce(Response.json({password:'secret-password'}))}];
 for(const c of cases){c.apply();await expect(getPublicPresentation('home','fr')).rejects.toMatchObject({status:503});expect(JSON.parse(String(error.mock.calls.at(-1)![0])).phase).toBe(c.phase);}
 expect(JSON.stringify([...info.mock.calls,...error.mock.calls])).not.toMatch(/credential|secret|password|api\.test|private body/);
});

it('restarts the galerist render on the current publication after a release conflict',async()=>{
 const previous='11111111-1111-4111-8111-111111111111';
 const current='22222222-2222-4222-8222-222222222222';
 const canonicalPath='/en/lucas-ratton';
 const conflict=Response.json({error:{code:'presentation_release_changed'}},{status:409});
 const presentation={valid:true,releaseId:current,pageKey:'galerist',locale:'en',pageIdentity:{canonicalPath},metaTitle:'Lucas Ratton'};
 const fetch=vi.spyOn(globalThis,'fetch')
  .mockResolvedValueOnce(conflict)
  .mockResolvedValueOnce(Response.json({kind:'canonical',canonicalPath,releaseId:current,presentation,artworkAddresses}));
 const onBase=vi.fn();

 await expect(getPublicGaleristPresentation('en',previous,canonicalPath,undefined,onBase)).resolves.toMatchObject(presentation);
 expect(conflict.body?.locked).toBe(false);
 expect(fetch.mock.calls.map(([url])=>new URL(String(url)).search)).toEqual([
  '?pageKey=galerist&locale=en&expectedReleaseId='+previous,
  '?slug=lucas-ratton&locale=en',
 ]);
 expect(onBase).toHaveBeenCalledExactlyOnceWith(presentation);
});

it('keeps a changed canonical address out of the current render',async()=>{
 const releaseId='11111111-1111-4111-8111-111111111111';
 const fetch=vi.spyOn(globalThis,'fetch')
  .mockResolvedValueOnce(Response.json({error:{code:'presentation_release_changed'}},{status:409}))
  .mockResolvedValueOnce(Response.json({kind:'redirect',canonicalPath:'/nouvelle-adresse',releaseId,artworkAddresses}));
 await expect(getPublicGaleristPresentation('fr',releaseId,'/ancienne-adresse')).rejects.toMatchObject({status:409,code:'presentation_release_changed'});
 expect(fetch).toHaveBeenCalledTimes(2);
});

it('preserves the typed language conflict without starting a presentation retry',async()=>{
 const fetch=vi.spyOn(globalThis,'fetch')
  .mockResolvedValueOnce(Response.json({error:{code:'language_policy_changed'}},{status:409}));
 await expect(getPublicGaleristPresentation('fr','old-release','/lucas-ratton')).rejects.toMatchObject({status:409,code:'language_policy_changed'});
 expect(fetch).toHaveBeenCalledTimes(1);
});

it('records an unknown address as information and a refused one as an error',async()=>{
 const fetch=vi.spyOn(globalThis,'fetch').mockResolvedValueOnce(new Response('{}',{status:404}));
 await expect(getPresentationAddress('wordpress','fr')).rejects.toMatchObject({status:404});
 expect(error).not.toHaveBeenCalled();expect(JSON.parse(String(info.mock.calls.at(-1)![0]))).toMatchObject({operation:'page-address',phase:'http',status:404});
 fetch.mockResolvedValueOnce(new Response('{}',{status:503}));
 await expect(getPresentationAddress('contact','fr')).rejects.toMatchObject({status:503});expect(error).toHaveBeenCalledTimes(1);
});
