import {describe,it,expect,vi} from "vitest";
vi.mock("server-only",()=>({}));
vi.mock("../../lib/i18n/request-language",()=>({languageBusinessHeaders:async()=>({})}));
const runtime=vi.hoisted(()=>({flag:"false"}));
vi.mock("../../lib/config/env",()=>({
 loadConfig:()=>({PRESENTATION_INSTAGRAM_STRIP_RENDER_ENABLED:runtime.flag,BACKEND_URL:"https://api.example.test",PUBLIC_PAGE_REQUEST_TIMEOUT_MS:1000,PUBLIC_MEDIA_DELIVERY_ORIGINS_JSON:'["https://link-bio-images.example.test"]'}),
 stringValue:(c:Record<string,string>,k:string)=>c[k],
 numberValue:(c:Record<string,number>,k:string)=>c[k],
 listValue:(c:Record<string,string>,k:string)=>JSON.parse(c[k]!)
}));
import {withPublicInstagram} from "../../lib/presentation/instagram-client";
import type {PublicPresentation} from "../../lib/presentation/types";
import {instagramFixture,instagramFixtureOrigins} from "../fixtures/instagram-strip";
import {validateInstagramProjection,validateInstagramEnvelope,validateInstagramCapability} from "../../lib/presentation/validate-instagram-response";
const expected={scope:"public" as const,id:instagramFixture().releaseId,pageKey:"home" as const,locale:"fr"};
describe("Instagram projection protocol",()=>{
 it("accepts exact public projection and closed capability",()=>{
  expect(validateInstagramProjection(instagramFixture(),expected,instagramFixtureOrigins).feed?.items).toHaveLength(15);
  expect(validateInstagramCapability({schemaVersion:1,available:false})).toBe(false);
  expect(()=>validateInstagramCapability({schemaVersion:1,available:true,token:"private"})).toThrow();
 });
 it("rejects extra/private fields, stale scope and bad identity",()=>{
  expect(()=>validateInstagramProjection({...instagramFixture(),accessToken:"private"},expected,instagramFixtureOrigins)).toThrow();
  expect(()=>validateInstagramProjection(instagramFixture(),{...expected,locale:"en"},instagramFixtureOrigins)).toThrow();
  const value=instagramFixture();value.feed!.items.push(value.feed!.items[0]!);expect(()=>validateInstagramProjection(value,expected,instagramFixtureOrigins)).toThrow();
 });
 it("rejects non-post links and unapproved/Meta image origins",()=>{
  const bad=instagramFixture();bad.feed!.items[0]!.permalink="https://www.instagram.com/profile/";expect(()=>validateInstagramProjection(bad,expected,instagramFixtureOrigins)).toThrow();
  const badImage=instagramFixture();badImage.feed!.items[0]!.image.variants[0]!.url="https://www.instagram.com/p/fixture/";expect(()=>validateInstagramProjection(badImage,expected)).toThrow();
  expect(()=>validateInstagramProjection(instagramFixture(),expected,["https://other.example.test"])).toThrow();
 });
 it("validates the expiry proof and does not expose suspended posts",()=>{
  const value=instagramFixture();value.feed!.validUntil=new Date(Date.parse(value.feed!.verifiedAt!)+240001).toISOString();expect(()=>validateInstagramProjection(value,expected)).toThrow();
  const suspended=instagramFixture();suspended.feed!.state="suspended";expect(()=>validateInstagramProjection(suspended,expected)).toThrow();
 });
 it("allows a validated BFF recovery envelope only for its original request",()=>{
  const value=instagramFixture();value.releaseId="00000000-0000-4000-8000-000000000099";const envelope={schemaVersion:1,requestedReleaseId:expected.id,projection:value};
  expect(validateInstagramEnvelope(envelope,expected).releaseId).toBe(value.releaseId);
  expect(()=>validateInstagramEnvelope({...envelope,requestedReleaseId:value.releaseId},expected)).toThrow();
 });
});

import {instagramSlot,instagramSlots,instagramTeamHint} from "../../lib/presentation/instagram-placement";
describe("resolved placement composition",()=>{
 it("keeps sides and order in the normalized visible slot; never appends an unknown anchor",()=>{
  const sections=[{id:"anchor"}],placements=[
   {id:"second",afterSectionId:"anchor",side:"beforeTeam",order:1},
   {id:"after",afterSectionId:"anchor",side:"afterTeam",order:0},
   {id:"first",afterSectionId:"anchor",side:"beforeTeam",order:0},
   {id:"hidden",afterSectionId:"invisible",side:"beforeTeam",order:0},
  ] as const;
  const slot=instagramSlots(sections,placements,1);
  expect(slot.before.map(p=>p.id)).toEqual(["first","second"]);expect(slot.after.map(p=>p.id)).toEqual(["after"]);
  expect(instagramSlot(sections,placements[3])).toBeNull();
 });
 it("remaps the mandatory artwork scene to the first supplemental slot, including team",()=>{
  expect(instagramSlot([],{afterSectionId:"scene"},"scene")).toBe(0);
  expect(instagramTeamHint([],{id:"team",afterSectionId:"scene"},"team","scene")).toEqual({id:"team",afterSectionId:null});
  expect(instagramTeamHint([],{id:"team",afterSectionId:"scene"},"other","scene")).toBeNull();
 });
});

import {isTechnicalPath} from "../../lib/i18n/routes";
it("recognizes only the closed Instagram BFF endpoints as technical routes",()=>{
 expect(isTechnicalPath("/api/presentation/instagram")).toBe(true);
 expect(isTechnicalPath("/api/presentation/instagram/preview")).toBe(true);
 expect(isTechnicalPath("/api/presentation/instagram/admin")).toBe(false);
});


describe("SSR sidecar transport",()=>{
 const core=(release=instagramFixture().releaseId)=>({releaseId:release,pageKey:"home",locale:"fr"} as PublicPresentation);
 it("does not request capability or projection when its rendering flag is off",async()=>{
  runtime.flag="false";
  const fetch=vi.spyOn(globalThis,"fetch"),reload=vi.fn(async()=>core());
  expect(await withPublicInstagram(core(),reload)).toEqual(core());expect(fetch).not.toHaveBeenCalled();expect(reload).not.toHaveBeenCalled();
 });
 it("falls back locally on a legacy 404 without reading a projection",async()=>{
  runtime.flag="true";
  const fetch=vi.spyOn(globalThis,"fetch").mockResolvedValueOnce(new Response(null,{status:404})),reload=vi.fn(async()=>core());
  expect(await withPublicInstagram(core(),reload)).toEqual(core());expect(fetch).toHaveBeenCalledTimes(1);
 });
 it("reads only one projection for a page with no placements",async()=>{
  runtime.flag="true";
  const empty={...instagramFixture(),placements:[],feed:null};
  const fetch=vi.spyOn(globalThis,"fetch").mockResolvedValueOnce(Response.json({schemaVersion:1,available:true})).mockResolvedValueOnce(Response.json(empty));
  expect((await withPublicInstagram(core(),async()=>core())).instagramExtension).toEqual(empty);expect(fetch).toHaveBeenCalledTimes(2);
 });
 it("on an explicit release race reads newest core and projection exactly once",async()=>{
  runtime.flag="true";
  const fresh=core("00000000-0000-4000-8000-000000000098"),reload=vi.fn(async()=>fresh);
  const fetch=vi.spyOn(globalThis,"fetch").mockResolvedValueOnce(Response.json({schemaVersion:1,available:true})).mockResolvedValueOnce(Response.json({error:{code:"instagram_release_changed"}},{status:409})).mockResolvedValueOnce(Response.json({...instagramFixture(),releaseId:fresh.releaseId}));
  expect(await withPublicInstagram(core(),reload)).toMatchObject({releaseId:fresh.releaseId,instagramExtension:{releaseId:fresh.releaseId}});expect(reload).toHaveBeenCalledTimes(1);expect(fetch).toHaveBeenCalledTimes(3);
 });
 it("does not retry a second race or an expected immutable release",async()=>{
  runtime.flag="true";
  const fresh=core("00000000-0000-4000-8000-000000000098"),reload=vi.fn(async()=>fresh),race=()=>Response.json({error:{code:"instagram_release_changed"}},{status:409});
  const fetch=vi.spyOn(globalThis,"fetch").mockResolvedValueOnce(Response.json({schemaVersion:1,available:true})).mockResolvedValueOnce(race()).mockResolvedValueOnce(race());vi.spyOn(console,"warn").mockImplementation(()=>undefined);
  expect(await withPublicInstagram(core(),reload)).toEqual({...fresh,instagramExtension:null});expect(reload).toHaveBeenCalledTimes(1);expect(fetch).toHaveBeenCalledTimes(3);
  fetch.mockClear();reload.mockClear();fetch.mockResolvedValueOnce(Response.json({schemaVersion:1,available:true})).mockResolvedValueOnce(race());
  expect(await withPublicInstagram(core(),reload,core().releaseId)).toEqual({...core(),instagramExtension:null});expect(reload).not.toHaveBeenCalled();expect(fetch).toHaveBeenCalledTimes(2);
 });
});
