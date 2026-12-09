import {expect,it,vi} from 'vitest';
import {fetchCatalogContinuation} from '../../lib/artworks/catalog-continuation';
const options={headers:{'X-Artwork-Address-Contract':'1'}};
it('retries the same page exactly once on a transient response',async()=>{
 const fetcher=vi.fn().mockResolvedValueOnce(new Response(null,{status:503})).mockResolvedValueOnce(Response.json({page:3}));
 const signal=new AbortController().signal;const result=await fetchCatalogContinuation('/api/artwork-catalog?page=3&catalogRevision=12',options,signal,fetcher);
 expect(result.status).toBe(200);expect(fetcher.mock.calls).toEqual(Array(2).fill(['/api/artwork-catalog?page=3&catalogRevision=12',{...options,signal}]));
});
it('never retries a conflict, quota or invalid query',async()=>{
 for(const status of [400,409,429]){const fetcher=vi.fn().mockResolvedValue(new Response(null,{status}));expect((await fetchCatalogContinuation('/api/artwork-catalog',options,new AbortController().signal,fetcher)).status).toBe(status);expect(fetcher).toHaveBeenCalledTimes(1);}
});
it('stops on cancellation instead of starting a second request',async()=>{
 const abort=new AbortController(),fetcher=vi.fn().mockImplementation(async()=>{abort.abort();return new Response(null,{status:503});});await expect(fetchCatalogContinuation('/api/artwork-catalog',options,abort.signal,fetcher)).rejects.toMatchObject({name:'AbortError'});expect(fetcher).toHaveBeenCalledTimes(1);
});
