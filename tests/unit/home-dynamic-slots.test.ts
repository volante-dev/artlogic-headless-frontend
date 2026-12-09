import {expect,it} from "vitest";
import {homeTeamLeads,instagramIsCritical} from "../../lib/home/dynamic-slots";
import type {PublicPresentation} from "../../lib/presentation/types";
import type {InstagramPlacement} from "../../lib/presentation/instagram-types";
const sections=[{id:"a"},{id:"b"}] as PublicPresentation["sections"];
const p={sections} as PublicPresentation;
const placement=(afterSectionId:string|null):InstagramPlacement=>({id:"ig",afterSectionId,side:"afterTeam",order:0});
it("recognizes early and later slots by active section IDs, not a gallery's assumed layout",()=>{
 expect(instagramIsCritical(p,[placement(null)],null)).toBe(true);
 expect(instagramIsCritical(p,[placement("a")],null)).toBe(false);
 expect(instagramIsCritical({...p,sections:[sections[1]!,sections[0]!]},[placement("a")],null)).toBe(false);
 expect(instagramIsCritical(p,[placement("missing")],null)).toBe(false);
});
it("includes team dependencies when the feed can move the first visible section",()=>{
 const team={...p,teamExtension:{section:{id:"team",afterSectionId:null}}} as PublicPresentation;
 expect(homeTeamLeads(team,false)).toBe(true);
 expect(instagramIsCritical(team,[placement("b")],{id:"team",afterSectionId:"b"})).toBe(true);
});
