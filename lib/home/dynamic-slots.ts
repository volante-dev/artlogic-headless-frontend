import type {InstagramPlacement,InstagramTeamHint} from "../presentation/instagram-types";
import {instagramSlot} from "../presentation/instagram-placement";
import type {PublicPresentation} from "../presentation/types";
import {teamInsertionIndex} from "../presentation/team-placement";

export function instagramIsCritical(presentation:Pick<PublicPresentation,"sections"|"teamExtension">,placements:InstagramPlacement[],hint:InstagramTeamHint|null){
 const {sections}=presentation,team=presentation.teamExtension?.section;
 return placements.some(p=>instagramSlot(sections,p)===0)||Boolean(team&&hint?.id===team.id&&(teamInsertionIndex(sections,team)===0||instagramSlot(sections,hint)===0));
}
export function homeTeamLeads(presentation:PublicPresentation,instagramVisible:boolean){
 const team=presentation.teamExtension?.section;
 if(!team)return false;
 const hint=instagramVisible?presentation.instagramExtension?.resolvedTeamPlacement:null;
 return teamInsertionIndex(presentation.sections,hint?.id===team.id?hint:team)===0;
}
