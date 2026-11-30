import {createServer} from 'node:http';
import {once} from 'node:events';
import {afterEach,expect,it,vi} from 'vitest';
vi.mock('server-only',()=>({}));
const state=vi.hoisted(()=>({config:{BACKEND_URL:'',PUBLIC_PAGE_REQUEST_TIMEOUT_MS:5000}}));
vi.mock('../../lib/config/env',async original=>({...await original<typeof import('../../lib/config/env')>(),loadConfig:()=>state.config}));
vi.mock('../../lib/i18n/request-language',()=>({languageBusinessHeaders:async()=>({'X-Site-Language-Contract':'1','X-Site-Language-Revision':'1'})}));
import {publicFetch} from '../../lib/api/client';
afterEach(()=>vi.restoreAllMocks());
it('lets the API use its cache on the wire without enabling the Next persistent cache',async()=>{
 vi.spyOn(console,'info').mockImplementation(()=>{});
 const requests:Record<string,string|string[]|undefined>[]=[],server=createServer((request,response)=>{requests.push(request.headers);response.setHeader('Content-Type','application/json');response.end('{}');});
 server.listen(0,'127.0.0.1');await once(server,'listening');
 try{
  const address=server.address();if(!address||typeof address==='string')throw Error('missing test address');state.config.BACKEND_URL='http://127.0.0.1:'+address.port;
  const fetch=vi.spyOn(globalThis,'fetch');
  for(let i=0;i<2;i++)await(await publicFetch('/v1/public/artwork-catalog?locale=fr',undefined,{artworkAddresses:true})).text();
  expect(requests).toHaveLength(2);
  for(const headers of requests){expect(headers['cache-control']).toBeUndefined();expect(headers.pragma).toBeUndefined();expect(headers['x-artwork-address-contract']).toBe('1');expect(headers['x-site-language-revision']).toBe('1');expect(headers.authorization).toBeUndefined();expect(headers.cookie).toBeUndefined();}
  expect(fetch.mock.calls[0]![1]).toMatchObject({cache:'default',next:{revalidate:0},redirect:'error'});
 }finally{server.closeAllConnections();await new Promise<void>((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}
});
