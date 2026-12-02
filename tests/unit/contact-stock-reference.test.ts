import {it,expect,vi} from 'vitest';
import {readArtworkStockNumber} from '../../lib/contact/stock-reference';
const input={id:'11111111-1111-4111-8111-111111111111',backendUrl:'https://api.example.test/',key:'synthetic-key',timeoutMs:45000};
it('accepts only the bounded optional stock reference and authenticates the server request',async()=>{
 const request=vi.fn<typeof fetch>().mockResolvedValue(Response.json({stockNumber:'LR0123'}));
 expect(await readArtworkStockNumber(input,request)).toBe('LR0123');
 expect(request).toHaveBeenCalledWith('https://api.example.test/v1/internal/contact/artworks/'+input.id+'/reference',expect.objectContaining({cache:'no-store',redirect:'error',headers:{Accept:'application/json','X-Contact-Key':'synthetic-key'}}));
});
it('keeps an old API, an unpopulated catalogue and failed optional lookups usable',async()=>{
 const warn=vi.spyOn(console,'warn').mockImplementation(()=>{});
 for(const response of [new Response(null,{status:404}),Response.json({stockNumber:null}),Response.json({stockNumber:'bad\nvalue'}),Response.json({stockNumber:42}),Response.json({stockNumber:'x'.repeat(121)}),Response.json({stockNumber:'x'.repeat(5000)}),Response.json({error:'failed'},{status:503})])expect(await readArtworkStockNumber(input,vi.fn<typeof fetch>().mockResolvedValue(response))).toBeNull();
 expect(await readArtworkStockNumber(input,vi.fn<typeof fetch>().mockRejectedValue(new Error('offline')))).toBeNull();expect(warn).toHaveBeenCalled();
 const request=vi.fn<typeof fetch>();expect(await readArtworkStockNumber({...input,key:''},request)).toBeNull();expect(request).not.toHaveBeenCalled();
});
