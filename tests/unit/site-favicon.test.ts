import {describe,it,expect,vi} from 'vitest';
import {faviconResponse,faviconFiles} from '../../lib/site-favicon/response';
import {fallbackFavicons} from '../../lib/site-favicon/fallback.generated';
const request=(query='')=>new Request('https://gallery.example.test/favicon.ico'+query);
const options=(status:number,headers:Record<string,string>={})=>({backendUrl:'https://api.example.test',allowedOrigins:['https://storage.example.test'],mock:false,fetch:vi.fn<typeof fetch>().mockResolvedValue(new Response(null,{status,headers})),warn:vi.fn()});
describe('favicon delivery and rolling upgrades',()=>{
 it.each([...faviconFiles])('serves the rounded black fallback for %s on a previous API',async file=>{const o=options(404),response=await faviconResponse(request('?file='+file),o);expect(response.status).toBe(200);expect(response.headers.get('cache-control')).toContain('s-maxage=300');const bytes=new Uint8Array(await response.arrayBuffer());expect(bytes.length).toBeGreaterThan(100);expect(response.headers.get('content-type')).toBe(file==='favicon.ico'?'image/x-icon':'image/png');expect(o.warn).not.toHaveBeenCalled();});
 it.each([...faviconFiles])('serves the configured %s from the stable site URL without exposing expiring storage links',async file=>{
  const location='https://storage.example.test/storage/v1/object/sign/media/site-favicons/version/'+file+'?token=synthetic',o=options(307,{location});
  const asset=fallbackFavicons[file],bytes=new Uint8Array(Buffer.from(asset.base64,'base64'));
  o.fetch.mockResolvedValueOnce(new Response(null,{status:307,headers:{location}})).mockResolvedValueOnce(new Response(bytes,{headers:{'Content-Type':asset.mime}}));
  const response=await faviconResponse(request('?file='+file),o);
  expect(response.status).toBe(200);expect(response.headers.get('location')).toBeNull();expect(response.headers.get('content-type')).toBe(asset.mime);expect(response.headers.get('cache-control')).toBe('public, max-age=300, s-maxage=300');
  expect(new Uint8Array(await response.arrayBuffer())).toEqual(bytes);
  expect(o.fetch).toHaveBeenNthCalledWith(2,location,expect.objectContaining({redirect:'manual',cache:'no-store'}));expect(o.warn).not.toHaveBeenCalled();
 });
 it.each([new Response('error page',{status:200,headers:{'Content-Type':'text/html'}}),new Response(null,{status:307,headers:{location:'https://other.example.test/icon.png'}}),new Response('broken',{headers:{'Content-Type':'image/png'}}),new Response('oversize',{headers:{'Content-Type':'image/png','Content-Length':'2097153'}})])('falls back safely on invalid or redirected Storage responses',async storage=>{
  const location='https://storage.example.test/storage/v1/object/sign/media/icon-192.png?token=synthetic',o=options(307,{location});
  o.fetch.mockResolvedValueOnce(new Response(null,{status:307,headers:{location}})).mockResolvedValueOnce(storage);
  const response=await faviconResponse(request('?file=icon-192.png'),o);expect(response.status).toBe(200);expect(response.headers.get('cache-control')).toContain('s-maxage=30');expect(response.headers.get('location')).toBeNull();expect(o.fetch).toHaveBeenCalledTimes(2);expect(o.warn).toHaveBeenCalledOnce();
 });
 it.each([503,403])('keeps the page usable on API %s, logging a distinct short-lived fallback',async status=>{const o=options(status),response=await faviconResponse(request(),o);expect(response.status).toBe(200);expect(response.headers.get('cache-control')).toContain('s-maxage=30');expect(o.warn).toHaveBeenCalledOnce();});
 it('does not redirect to an untrusted host',async()=>{const o=options(307,{location:'https://untrusted.example.test/storage/v1/object/sign/icon?token=x'}),response=await faviconResponse(request(),o);expect(response.status).toBe(200);expect(response.headers.get('location')).toBeNull();expect(o.warn).toHaveBeenCalledOnce();});
 it('bounds input and does not query the API for unknown formats',async()=>{const o=options(404);expect((await faviconResponse(request('?file=evil.svg'),o)).status).toBe(404);expect((await faviconResponse(request('?file=icon-32.png&file=favicon.ico'),o)).status).toBe(404);expect(o.fetch).not.toHaveBeenCalled();});
});
