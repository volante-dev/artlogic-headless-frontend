/** Geometry and intent of one document. This module has no DOM or clock dependencies. */
export type Appearance="standard"|"immersive";
export type StableMode="natural"|"parked"|"floating";
export type HeaderMode=StableMode|"entering"|"leaving";
export type Direction="up"|"down";
export type IntentSource="wheel"|"touch"|"keyboard"|"scrollbar"|"controlled-user";
export type ScrollPolicy="preserve"|"reset-destination";
export const revealThreshold=16,jitterThreshold=3,transitionDuration=260,alignmentTolerance=1;
export interface GeometryInput{
 appearance:Appearance;frameHeight:number;paddingBlock:number;naturalBorder:number;floatingBorder:number;
 originTop:number;left:number;width:number;viewportTop:number;viewportHeight:number;viewportWidth:number;
 scrollY:number;maxScrollY:number;geometryEpoch:number;
}
export interface OriginGeometry extends GeometryInput{naturalHeight:number;floatingHeight:number;originBottom:number;}
export interface ScrollIntent{source:IntentSource|null;epoch:number;lastY:number;extremeY:number;originY:number;direction:Direction|"none";excursion:number;qualified:boolean;inputActive:boolean;autoDepth:number;lastMovementAt:number}
export interface OriginSnapshot{identity:string;scrollY:number;target:StableMode}
export interface HeaderState{
 mode:HeaderMode;target:StableMode;visualTop:number;transitionEpoch:number;transitionStart:number|null;deadline:number|null;
 surfaceDepth:number;readerActive:boolean;menuPhase:"closed"|"open"|"closing";keyboardFocus:boolean;
 navigation:"initial"|"ready"|"navigating"|"refreshing"|"error"|"settling";reducedMotion:boolean;originSnapshot:OriginSnapshot|null;
}
export function initialHeaderState():HeaderState{return {mode:"natural",target:"natural",visualTop:0,transitionEpoch:0,transitionStart:null,deadline:null,surfaceDepth:0,readerActive:false,menuPhase:"closed",keyboardFocus:false,navigation:"initial",reducedMotion:false,originSnapshot:null};}
export function clampScroll(value:number,max:number){return Number.isFinite(value)&&Number.isFinite(max)?Math.max(0,Math.min(value,Math.max(0,max))):0;}
export function geometry(input:GeometryInput):OriginGeometry|null{
 const {appearance,frameHeight,paddingBlock,naturalBorder,floatingBorder,originTop,left,width,viewportTop,viewportHeight,viewportWidth,scrollY,maxScrollY,geometryEpoch}=input;
 if(![frameHeight,paddingBlock,naturalBorder,floatingBorder,originTop,left,width,viewportTop,viewportHeight,viewportWidth,scrollY,maxScrollY,geometryEpoch].every(Number.isFinite)||frameHeight<=0||paddingBlock<0||naturalBorder<0||floatingBorder<0||width<=0||viewportHeight<=0||viewportWidth<=0)return null;
 const naturalHeight=frameHeight+paddingBlock+naturalBorder,floatingHeight=frameHeight+paddingBlock+floatingBorder;
 return {...input,appearance,naturalHeight,floatingHeight,originBottom:originTop+naturalHeight,scrollY:clampScroll(scrollY,maxScrollY),maxScrollY:Math.max(0,maxScrollY)};
}
export function naturalReservation(g:OriginGeometry,mode:HeaderMode){return mode!=="natural"&&g.appearance==="standard"?g.naturalHeight:0;}
export function initialScrollIntent(y:number,epoch=0):ScrollIntent{return {source:null,epoch,lastY:y,extremeY:y,originY:y,direction:"none",excursion:0,qualified:false,inputActive:false,autoDepth:0,lastMovementAt:0};}
export function sampleIntent(previous:ScrollIntent,y:number,attributed:boolean):{intent:ScrollIntent;direction:Direction|null}{
 if(!attributed)return {intent:initialScrollIntent(y,previous.epoch+1),direction:null};
 const i={...previous,lastY:y,inputActive:true};
 if(i.direction==="none"){
  const delta=y-i.originY;if(delta===0)return {intent:i,direction:null};
  i.direction=delta<0?"up":"down";i.extremeY=y;
 }else if(i.direction==="up"){
  if(y<i.extremeY)i.extremeY=y;
  else if(y-i.extremeY>jitterThreshold){i.originY=i.extremeY;i.extremeY=y;i.direction="down";i.qualified=false;}
 }else{
  if(y>i.extremeY)i.extremeY=y;
  else if(i.extremeY-y>jitterThreshold){i.originY=i.extremeY;i.extremeY=y;i.direction="up";i.qualified=false;}
 }
 i.excursion=Math.abs(i.extremeY-i.originY);
 const direction=!i.qualified&&i.excursion>=revealThreshold?i.direction:null;
 if(direction)i.qualified=true;
 return {intent:i,direction};
}
export function naturalVisible(g:OriginGeometry){return g.originBottom>g.viewportTop;}
export function atOrigin(g:OriginGeometry){return g.originTop>=g.viewportTop-alignmentTolerance&&g.scrollY<=alignmentTolerance;}
/** Direction is an event, not a continuously true condition. Preserve target on rebaseline. */
export function placementTarget(current:StableMode,g:OriginGeometry,direction:Direction|null):StableMode{
 if(atOrigin(g))return "natural";
 if(current==="natural")return naturalVisible(g)?"natural":direction==="up"?"floating":"parked";
 if(current==="parked"){
  if(naturalVisible(g))return "natural";
  return direction==="up"?"floating":"parked";
 }
 if(direction==="down")return naturalVisible(g)?"natural":"parked";
 return "floating";
}
export function alignmentTarget(current:StableMode,g:OriginGeometry,visualTop:number):"natural"|"align"|StableMode{
 if(!atOrigin(g))return current;
 return Math.abs(visualTop-g.originTop)<=alignmentTolerance?"natural":"align";
}
export function destinationTarget(g:OriginGeometry):StableMode{return naturalVisible(g)?"natural":"parked";}
/** Resolve a completed automatic movement or the last external surface's origin. */
export function recoveredTarget(snapshot:OriginSnapshot|null,identity:string,g:OriginGeometry,policy:ScrollPolicy):StableMode|null{
 if(snapshot&&snapshot.identity===identity&&Math.abs(snapshot.scrollY-g.scrollY)<=alignmentTolerance){
  return atOrigin(g)?"natural":snapshot.target==="floating"?"floating":destinationTarget(g);
 }
 return policy==="reset-destination"||snapshot?destinationTarget(g):null;
}
export function targetTop(target:StableMode,g:OriginGeometry){
 if(target==="floating")return g.viewportTop;
 if(target==="parked")return g.viewportTop-g.floatingHeight;
 return Math.max(g.viewportTop-g.floatingHeight,Math.min(g.viewportTop,g.originTop));
}
/** Existing cubic-bezier(.23,1,.32,1); finite Newton/bisection, no layout work. */
export function easedProgress(p:number){
 if(p<=0)return 0;if(p>=1)return 1;
 let lo=0,hi=1;
 for(let i=0;i<18;i++){const t=(lo+hi)/2,u=1-t,x=3*u*u*t*.23+3*u*t*t*.32+t*t*t;if(x<p)lo=t;else hi=t;}
 const t=(lo+hi)/2;return 1-(1-t)**3;
}

/** Browser chrome/keyboard transitions can temporarily report an offset from a previous viewport. */
export function boundedViewportTop(offset:number,visualHeight:number,layoutHeight:number,scale:number):number{
 if(![offset,visualHeight,layoutHeight,scale].every(Number.isFinite)||Math.abs(scale-1)>.01)return 0;
 return Math.min(Math.max(0,offset),Math.max(0,layoutHeight-visualHeight));
}
export function resumedTarget(snapshot:OriginSnapshot,identity:string,g:OriginGeometry):StableMode{
 if(atOrigin(g))return "natural";
 if(snapshot.identity===identity&&snapshot.target==="floating")return "floating";
 return destinationTarget(g);
}
