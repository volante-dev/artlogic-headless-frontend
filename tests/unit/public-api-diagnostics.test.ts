// Exercise the existing V0 diagnostic/timeout path with an explicitly admitted legacy request.
vi.mock('../../lib/i18n/request-language',()=>({languageBusinessHeaders:async()=>({})}));
import {afterEach,expect,it,vi} from 'vitest';
vi.mock('server-only',()=>({}));
vi.mock('../../lib/config/env',()=>({loadConfig:()=>({BACKEND_URL:'https://private-api.test',PUBLIC_PAGE_REQUEST_TIMEOUT_MS:45000}),stringValue:(c:Record<string,string>,key:string)=>c[key],numberValue:(c:Record<string,number>,key:string)=>c[key]}));
import {publicFetch} from '../../lib/api/client';
import {getEditorialSections} from '../../lib/navigation/editorial-sections';
afterEach(()=>vi.restoreAllMocks());
it('correlates API header timing without logging the URL, query or content',async()=>{
 const info=vi.spyOn(console,'info').mockImplementation(()=>{}),fetch=vi.spyOn(globalThis,'fetch').mockResolvedValue(Response.json({private:'body'},{headers:{'x-api-instance-id':'instance-1','x-api-initialization-id':'initialization-1'}}));
 await publicFetch('/v1/public/artworks?q=private-title');const event=JSON.parse(String(info.mock.calls[0]![0]));expect(event).toMatchObject({event:'public_api_fetch',category:'artworks',result:'headers',apiInstanceId:'instance-1',apiInitializationId:'initialization-1'});expect(event.durationMs).toBeGreaterThanOrEqual(0);expect(fetch.mock.calls[0]![1]).toMatchObject({cache:'default',next:{revalidate:0},headers:{'X-API-Read-Id':event.readId}});expect(JSON.stringify(info.mock.calls)).not.toMatch(/private-title|private-api|body/);
});
it('reports failed transfers without serializing network exceptions',async()=>{
 const info=vi.spyOn(console,'info').mockImplementation(()=>{});vi.spyOn(globalThis,'fetch').mockRejectedValue(Error('private credentials in https://username:password@host'));await expect(publicFetch('/v1/public/site-content')).rejects.toMatchObject({status:503});expect(JSON.parse(String(info.mock.calls[0]![0]))).toMatchObject({result:'network_error'});expect(JSON.stringify(info.mock.calls)).not.toMatch(/password|username|credentials/);
});
it('uses the explicit editorial section statuses and keeps the old behavior with an older API',async()=>{
 vi.spyOn(console,'info').mockImplementation(()=>{});
 const fetch=vi.spyOn(globalThis,'fetch')
  .mockResolvedValueOnce(Response.json({news:false,exhibitions:true,publications:false}))
  .mockResolvedValueOnce(new Response(null,{status:404}))
  .mockResolvedValueOnce(new Response(null,{status:503}));
 expect(await getEditorialSections()).toEqual({news:false,exhibitions:true,publications:false});
 expect(await getEditorialSections()).toEqual({news:true,exhibitions:true,publications:true});
 await expect(getEditorialSections()).rejects.toMatchObject({status:503});
 expect(fetch.mock.calls.map(([url])=>new URL(String(url)).pathname)).toEqual(Array(3).fill('/v1/public/navigation/editorial-sections'));
});
