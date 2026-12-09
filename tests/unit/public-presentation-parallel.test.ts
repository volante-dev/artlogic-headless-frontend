import {beforeEach,expect,it,vi} from "vitest";
const team=vi.hoisted(()=>({available:vi.fn(),read:vi.fn(),Changed:class extends Error{}}));
const instagram=vi.hoisted(()=>({available:vi.fn(),read:vi.fn(),Changed:class extends Error{}}));
vi.mock("server-only",()=>({}));
vi.mock("../../lib/presentation/team-client",()=>({teamAvailable:team.available,readTeam:team.read,TeamReleaseChanged:team.Changed}));
vi.mock("../../lib/presentation/instagram-client",()=>({instagramAvailable:instagram.available,readPublicInstagram:instagram.read,InstagramReleaseChanged:instagram.Changed}));
import {loadPresentationWithExtensions} from "../../lib/presentation/public-extensions";
import type {PublicPresentation} from "../../lib/presentation/types";
const core=(releaseId:string)=>({releaseId,pageKey:"home",locale:"fr"} as PublicPresentation);
function deferred<T>(){let resolve!:(value:T)=>void,reject!:(error:unknown)=>void;const promise=new Promise<T>((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};}
const teamProjection=(releaseId:string)=>({releaseId,scope:"public",pageKey:"home",locale:"fr",section:null});
const igProjection=(releaseId:string)=>({releaseId,scope:"public",pageKey:"home",locale:"fr",placements:[],feed:null});
beforeEach(()=>{
 vi.resetAllMocks();vi.spyOn(console,"warn").mockImplementation(()=>{});
 team.available.mockResolvedValue(true);instagram.available.mockResolvedValue(true);
 team.read.mockImplementation(async(p:PublicPresentation)=>teamProjection(p.releaseId));
 instagram.read.mockImplementation(async(release:string)=>igProjection(release));
});
it("starts capabilities with the base, then starts both sidecars and warms navigation without waiting for either",async()=>{
 const base=deferred<PublicPresentation>(),teamGate=deferred<ReturnType<typeof teamProjection>>(),igGate=deferred<ReturnType<typeof igProjection>>();
 const load=vi.fn(()=>base.promise),navigation=vi.fn();
 team.read.mockReturnValue(teamGate.promise);instagram.read.mockReturnValue(igGate.promise);
 const pending=loadPresentationWithExtensions(load,{instagram:true,onBase:navigation});
 expect(load).toHaveBeenCalledOnce();expect(team.available).toHaveBeenCalledOnce();expect(instagram.available).toHaveBeenCalledOnce();
 expect(team.read).not.toHaveBeenCalled();expect(instagram.read).not.toHaveBeenCalled();
 base.resolve(core("A"));
 await vi.waitFor(()=>{expect(team.read).toHaveBeenCalledWith(core("A"));expect(instagram.read).toHaveBeenCalledWith("A","home","fr");});
 expect(navigation).toHaveBeenCalledWith(core("A"));
 teamGate.resolve(teamProjection("A"));igGate.resolve(igProjection("A"));
 expect(await pending).toEqual({...core("A"),teamExtension:teamProjection("A"),instagramExtension:igProjection("A")});
});
it("does not delay the ready sidecar behind a slow unrelated capability",async()=>{
 const slow=deferred<boolean>();team.available.mockReturnValue(slow.promise);
 const result=loadPresentationWithExtensions(async()=>core("A"),{instagram:true});
 await vi.waitFor(()=>expect(instagram.read).toHaveBeenCalledWith("A","home","fr"));
 expect(team.read).not.toHaveBeenCalled();slow.resolve(false);
 expect(await result).toEqual({...core("A"),instagramExtension:igProjection("A")});
});
it.each(["team","instagram"])("reloads both sidecars exactly once when %s sees a release change",async(module)=>{
 const load=vi.fn().mockResolvedValueOnce(core("A")).mockResolvedValueOnce(core("B")),navigation=vi.fn();
 if(module==="team")team.read.mockRejectedValueOnce(new team.Changed());else instagram.read.mockRejectedValueOnce(new instagram.Changed());
 expect(await loadPresentationWithExtensions(load,{instagram:true,onBase:navigation})).toEqual({...core("B"),teamExtension:teamProjection("B"),instagramExtension:igProjection("B")});
 expect(load).toHaveBeenCalledTimes(2);expect(navigation.mock.calls).toEqual([[core("A")],[core("B")]]);
 expect(team.read.mock.calls).toEqual([[core("A")],[core("B")]]);expect(instagram.read.mock.calls).toEqual([["A","home","fr"],["B","home","fr"]]);
});
it("preserves an immutable expected release and locally degrades a failing extension",async()=>{
 const load=vi.fn(async()=>core("A"));instagram.read.mockRejectedValueOnce(new instagram.Changed());team.available.mockRejectedValueOnce(Error("timeout"));
 expect(await loadPresentationWithExtensions(load,{instagram:true,expectedReleaseId:"A"})).toEqual({...core("A"),teamExtension:null,instagramExtension:null});
 expect(load).toHaveBeenCalledOnce();expect(team.read).not.toHaveBeenCalled();
});
it("omits unsupported sidecars and maintains the null recovery signal for an unavailable one",async()=>{
 team.available.mockResolvedValueOnce(false);instagram.read.mockRejectedValueOnce(Error("unavailable"));
 expect(await loadPresentationWithExtensions(async()=>core("A"),{instagram:true})).toEqual({...core("A"),instagramExtension:null});
 expect(team.read).not.toHaveBeenCalled();
 instagram.available.mockClear();team.available.mockResolvedValueOnce(false);
 expect(await loadPresentationWithExtensions(async()=>core("A"),{instagram:false})).toEqual(core("A"));
 expect(instagram.available).not.toHaveBeenCalled();
});
it("does not mix releases on a second race or on a failed base refresh",async()=>{
 let load=vi.fn().mockResolvedValueOnce(core("A")).mockResolvedValueOnce(core("B"));
 instagram.read.mockRejectedValueOnce(new instagram.Changed()).mockRejectedValueOnce(new instagram.Changed());
 expect(await loadPresentationWithExtensions(load,{instagram:true})).toEqual({...core("B"),teamExtension:teamProjection("B"),instagramExtension:null});
 expect(load).toHaveBeenCalledTimes(2);
 load=vi.fn().mockResolvedValueOnce(core("A")).mockRejectedValueOnce(Error("unavailable"));
 team.read.mockRejectedValueOnce(new team.Changed());
 expect(await loadPresentationWithExtensions(load,{instagram:true})).toEqual({...core("A"),teamExtension:null,instagramExtension:igProjection("A")});
});
