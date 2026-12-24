import {afterEach,expect,it,vi} from "vitest";
vi.mock("server-only",()=>({}));
vi.mock("../../lib/config/env",()=>({loadConfig:()=>({BACKEND_URL:"https://backend.example.test",PUBLIC_PAGE_REQUEST_TIMEOUT_MS:30000}),stringValue:(c:Record<string,unknown>,k:string)=>c[k],numberValue:(c:Record<string,unknown>,k:string)=>c[k]}));
vi.mock("../../lib/home/validate-public-home",()=>({validatePublicHome:vi.fn(()=>({mode:"prepared"}))}));
import {getPublicHome,boundedHomeJson} from "../../lib/home/client";
import {publicReadCache} from "../../lib/api/public-read-cache";
import type {HomeExpected} from "../../lib/home/validate-public-home";
const expected={siteId:"c86e5739-b697-4b2e-a747-51e9c04789a8",profileId:"default",locale:"it",catalogue:"registered",policy:{publicRevision:"22"}} as HomeExpected;
afterEach(()=>vi.unstubAllGlobals());
it("uses only the configured origin, strict v1 negotiation and the shared public read cache",async()=>{
 const fetch=vi.fn(async()=>new Response("{}",{headers:{"x-home-projection-contract":"1","content-type":"application/json"}}));vi.stubGlobal("fetch",fetch);
 expect(await getPublicHome(expected)).toEqual({mode:"prepared"});
 expect(fetch).toHaveBeenCalledOnce();expect(fetch).toHaveBeenCalledWith("https://backend.example.test/v1/public/home?locale=it&revision=22&catalogue=registered",expect.objectContaining({...publicReadCache,redirect:"error",headers:expect.objectContaining({"X-Home-Projection-Contract":"1","X-Site-Language-Revision":"22"})}));
});
it.each([404,501,503])("fails closed without a legacy fallback for %s",async status=>{
 const fetch=vi.fn(async()=>new Response("{}",{status}));vi.stubGlobal("fetch",fetch);await expect(getPublicHome(expected)).rejects.toMatchObject({code:"home_unavailable"});expect(fetch).toHaveBeenCalledOnce();
});
it("recognizes only an exact negotiated unsupported-catalogue receipt",async()=>{
 vi.stubGlobal("fetch",vi.fn(async()=>Response.json({error:{code:"capability_unavailable",details:[{field:"catalogue",reason:"unsupported_catalogue"}]}},{status:503,headers:{"x-home-projection-contract":"1"}})));
 await expect(getPublicHome(expected)).rejects.toMatchObject({code:"capability_unavailable",details:[{field:"catalogue",reason:"unsupported_catalogue"}]});
});
it("rejects bytes over the aggregate bound, including multibyte data",async()=>{
 await expect(boundedHomeJson(new Response(JSON.stringify({x:"ééé"})),10)).rejects.toMatchObject({code:"invalid_response"});
 expect(await boundedHomeJson(new Response('{"x":1}'),10)).toEqual({x:1});
});
