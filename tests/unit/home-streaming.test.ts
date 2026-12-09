import {beforeEach,it,expect,vi} from "vitest";
vi.mock("server-only",()=>({}));
const f=vi.hoisted(()=>({core:vi.fn(),instagram:vi.fn(),team:vi.fn(),enabled:true}));
vi.mock("../../lib/home/load-public-home",()=>({loadPublicHome:f.core}));
vi.mock("../../lib/config/env",()=>({loadConfig:()=>({PRESENTATION_INSTAGRAM_STRIP_RENDER_ENABLED:f.enabled?"true":"false"})}));
vi.mock("../../lib/presentation/instagram-client",()=>({readPublicInstagramWithSignal:f.instagram}));
vi.mock("../../lib/presentation/team-client",()=>({readTeam:f.team}));
vi.mock("../../lib/i18n/site-messages",()=>({hasRuntimeModule:()=>true}));
import {loadHomePresentation} from "../../lib/home/load-home-presentation";
const core=(anchor:string|null)=>({presentation:{releaseId:"release",pageKey:"home",locale:"it",sections:[{id:"first"}]},content:{messages:{}},policy:{publicRevision:"1"},instagram:{state:"available",placements:[{id:"ig",afterSectionId:anchor,order:0,side:"afterTeam"}],resolvedTeamPlacement:null}});
beforeEach(()=>{f.core.mockReset();f.instagram.mockReset();f.team.mockReset();f.enabled=true;});
it("returns the core and stable secondary slot without awaiting or even starting the live feed",async()=>{
 f.core.mockResolvedValue(core("first"));f.instagram.mockImplementation(()=>new Promise(()=>{}));
 const result=await loadHomePresentation();
 expect(result).toMatchObject({releaseId:"release",homeDeferredInstagram:true,instagramExtension:{feed:null,placements:[{afterSectionId:"first"}]}});
 expect(f.instagram).not.toHaveBeenCalled();
});
it("aborts an unresolved leading placement within the bounded initial deadline",async()=>{
 vi.useFakeTimers();
 try{
  f.core.mockResolvedValue(core(null));f.instagram.mockImplementation(()=>new Promise(()=>{}));
  const pending=loadHomePresentation();
  await vi.advanceTimersByTimeAsync(1000);
  expect(await pending).toMatchObject({homeOptimized:true});
  const signal=f.instagram.mock.calls[0]![3] as AbortSignal;expect(signal.aborted).toBe(true);
  expect((await pending)?.instagramExtension).toBeUndefined();
 }finally{vi.useRealTimers();}
});
it("does not read live Instagram when the frontend module is disabled",async()=>{
 f.enabled=false;f.core.mockResolvedValue(core(null));expect((await loadHomePresentation())?.instagramExtension).toBeUndefined();expect(f.instagram).not.toHaveBeenCalled();
});
