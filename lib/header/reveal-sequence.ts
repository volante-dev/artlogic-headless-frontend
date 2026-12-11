import {transitionDuration} from "./scroll-reveal-state";

export interface RevealOpacity{glass:number;content:number}
type Channel={from:number;to:number;duration:number;delay:number};
const glassDuration=120,contentDuration=transitionDuration-glassDuration;
const clamp=(value:number)=>Number.isFinite(value)?Math.max(0,Math.min(1,value)):0;

/** Reveal the surface before the controls; on exit reverse the order. A
 * reversal starts from the currently painted opacity, so it never flashes. */
export function revealSequence(current:RevealOpacity,show:boolean){
 const to=show?1:0;
 const channel=(value:number,fullDuration:number):Channel=>{const from=clamp(value);return {from,to,duration:Math.round(Math.abs(to-from)*fullDuration),delay:0};};
 const glass=channel(current.glass,glassDuration),content=channel(current.content,contentDuration);
 if(show)content.delay=glass.duration;else glass.delay=content.duration;
 return {glass,content,duration:glass.duration+content.duration};
}
