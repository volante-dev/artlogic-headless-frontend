import {beforeEach,it,expect,vi} from 'vitest';
vi.mock('server-only',()=>({}));
const state=vi.hoisted(()=>({fetch:vi.fn(),json:vi.fn()}));
vi.mock('../../lib/api/client',async original=>({...await original<typeof import('../../lib/api/client')>(),publicFetch:state.fetch,publicJson:state.json}));
import {getGalleryCatalog,getGalleryExperience,resolveArtworkAddress} from '../../lib/artworks/server';
import {getArtwork,listArtworks} from '../../lib/api/artworks';
import {artworkHref} from '../../lib/artworks/artwork-href';
import v0 from '../../../backend/tests/fixtures/artwork-addresses/v0.json';
const address={artworkId:v0.catalog.items[0]!.id,locale:'fr',slug:'etude',canonicalPath:'/artworks/etude',alternates:[{locale:'en',slug:'study',path:'/en/artworks/study'}]};
const set={schemaVersion:1,mode:'active',addressRevision:'2',contextRevision:'ctx.1',items:[address]};
const catalog={...v0.catalog,artworkAddresses:{...set,items:[address,{...address,artworkId:v0.catalog.items[1]!.id,slug:'etude-2',canonicalPath:'/artworks/etude-2'}]}};
beforeEach(()=>{state.fetch.mockReset();state.json.mockReset();});
it('uses short URLs from the business response without a capability request',async()=>{
 state.fetch.mockResolvedValue(Response.json(catalog));
 const result=await getGalleryCatalog();expect(result.items[0]!.publicAddress).toEqual(address);expect(artworkHref(result.items[0]!,'en','fr')).toBe('/en/artworks/study');
 expect(state.fetch).toHaveBeenCalledTimes(1);expect(state.fetch.mock.calls[0]![0]).toBe('/v1/public/artwork-catalog?includeTypes=1');expect(state.fetch.mock.calls[0]![2]).toMatchObject({artworkAddresses:true});
});
it('never falls back to historical links when an address is absent or invalid',async()=>{
 for(const value of [v0.catalog,{...v0.catalog,items:[v0.catalog.items[0]],artworkAddresses:{...set,items:[]}},{...v0.catalog,items:[v0.catalog.items[0]],artworkAddresses:{...set,items:[{...address,canonicalPath:'https://foreign.example/'}]}}]){
  state.fetch.mockResolvedValueOnce(Response.json(value));await expect(getGalleryCatalog()).rejects.toMatchObject({status:503,code:'invalid_response'});
 }
 expect(state.fetch).toHaveBeenCalledTimes(3);
});
it('keeps the old browser DTO available only when explicitly requested',async()=>{
 state.fetch.mockResolvedValue(Response.json(v0.catalog));const result=await getGalleryCatalog({},false,undefined,true,false);expect(result.items).toEqual(v0.catalog.items);expect(result).not.toHaveProperty('artworkAddresses');expect(state.fetch).toHaveBeenCalledTimes(1);expect(state.fetch.mock.calls[0]![2]).toMatchObject({artworkAddresses:false});
});
it('reads an addressed experience in one request',async()=>{
 state.fetch.mockResolvedValueOnce(Response.json({...v0.experience,locale:'fr',artworkAddresses:set}));const result=await getGalleryExperience('etude','fr');expect(result.artwork.publicAddress).toEqual(address);expect(state.fetch).toHaveBeenCalledTimes(1);
});
it('resolves a short URL directly and preserves not found and upstream errors',async()=>{
 state.fetch.mockResolvedValueOnce(Response.json({schemaVersion:1,mode:'active',addressRevision:'2',contextRevision:'ctx.1',address,requestedLocale:'fr',decision:'canonical',redirect:false,redirectStatus:null}));
 expect((await resolveArtworkAddress('etude','fr')).address).toEqual(address);expect(state.fetch.mock.calls[0]![0]).toBe('/v1/public/artwork-addresses/resolve?locale=fr&reference=etude');
 for(const status of [404,403,503]){state.fetch.mockResolvedValueOnce(Response.json({error:{code:'not_found'}},{status}));await expect(resolveArtworkAddress('etude','fr')).rejects.toMatchObject({status:status===404?404:503});}
 expect(state.fetch).toHaveBeenCalledTimes(4);
});
it('reads artwork DTOs directly without an address preflight or a historical fallback',async()=>{
 state.json.mockResolvedValueOnce({...v0.catalog.items[0],artworkAddresses:set});expect((await getArtwork(address.artworkId)).publicAddress).toEqual(address);
 state.json.mockResolvedValueOnce({items:[v0.catalog.items[0]],nextCursor:null,catalogRevision:1,artworkAddresses:set});expect((await listArtworks()).items[0]!.publicAddress).toEqual(address);
 state.json.mockResolvedValueOnce(v0.catalog.items[0]);await expect(getArtwork(address.artworkId)).rejects.toThrow('invalid_artwork_address_response');
 expect(state.json).toHaveBeenCalledTimes(3);expect(state.fetch).not.toHaveBeenCalled();
});
