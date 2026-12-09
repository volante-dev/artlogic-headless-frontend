import {describe,it,expect} from "vitest";
import {geometry,clampScroll,naturalReservation,initialHeaderState,initialScrollIntent,sampleIntent,placementTarget,alignmentTarget,easedProgress,recoveredTarget,boundedViewportTop,resumedTarget} from "../../lib/header/scroll-reveal-state";
const box=(top=0,appearance:"standard"|"immersive"="standard")=>geometry({appearance,frameHeight:48,paddingBlock:40,naturalBorder:appearance==="standard"?1:0,floatingBorder:1,originTop:top,left:0,width:1440,viewportTop:0,viewportHeight:900,viewportWidth:1440,scrollY:Math.max(0,-top),maxScrollY:4000,geometryEpoch:1})!;
describe("header geometry and directional state",()=>{
 it("reserves exactly natural geometry, including the border difference",()=>{
  const g=box(-200);expect(g.naturalHeight).toBe(89);expect(g.floatingHeight).toBe(89);expect(naturalReservation(g,"parked")).toBe(89);expect(naturalReservation(g,"natural")).toBe(0);
  const hero=box(-200,"immersive");expect(hero.naturalHeight).toBe(88);expect(hero.floatingHeight).toBe(89);expect(naturalReservation(hero,"floating")).toBe(0);
  expect(geometry({...g,frameHeight:0,paddingBlock:0,naturalBorder:0,floatingBorder:0})).toBeNull();
  expect(clampScroll(-9,200)).toBe(0);expect(clampScroll(220,200)).toBe(200);
 });
 it("starts natural without a directional episode",()=>{expect(initialHeaderState().mode).toBe("natural");expect(initialScrollIntent(0).direction).toBe("none");});
 it("accumulates net travel with jitter and requires 16px in each direction",()=>{
  let i=initialScrollIntent(500);const sample=(y:number)=>{const result=sampleIntent(i,y,true);i=result.intent;return result.direction;};
  expect(sample(494)).toBe(null);expect(sample(496)).toBe(null);expect(sample(485)).toBe(null);expect(sample(484)).toBe("up");expect(sample(480)).toBe(null);
  expect(sample(483)).toBe(null);expect(sample(484)).toBe(null);expect(sample(496)).toBe("down");
 });
 it("never interprets unassigned movement or elastic clamping as intention",()=>{
  const initial=initialScrollIntent(800);const a=sampleIntent(initial,100,false);expect(a.direction).toBe(null);expect(a.intent.extremeY).toBe(100);
  expect(sampleIntent(a.intent,84,true).direction).toBe("up");
 });
 it("parks only when natural origin is gone and reveals on a genuine reversal",()=>{
  expect(placementTarget("natural",box(-50),"up")).toBe("natural");
  expect(placementTarget("natural",box(-100),null)).toBe("parked");
  expect(placementTarget("parked",box(-100),"up")).toBe("floating");
  expect(placementTarget("floating",box(-100),null)).toBe("floating");
  expect(placementTarget("floating",box(-100),"down")).toBe("parked");
 });
 it("allows a near-top handoff only after visual alignment, with a bounded move",()=>{
  const g=box(0);expect(alignmentTarget("floating",g,-24)).toBe("align");expect(alignmentTarget("floating",g,0)).toBe("natural");
  expect(placementTarget("parked",box(-40),null)).toBe("natural");
  expect(placementTarget("floating",box(-40),"down")).toBe("natural");
  expect(easedProgress(0)).toBe(0);expect(easedProgress(1)).toBe(1);expect(easedProgress(.5)).toBeGreaterThan(.8);
 });
});

describe("context and surface recovery",()=>{
 it("restores a floating or parked header only for the same restored origin within a pixel",()=>{
  const snapshot={identity:"catalog:fr",scrollY:200,target:"floating" as const};
  expect(recoveredTarget(snapshot,"catalog:fr",box(-200.8),"preserve")).toBe("floating");
  expect(recoveredTarget({...snapshot,target:"parked"},"catalog:fr",box(-200),"preserve")).toBe("parked");
  expect(recoveredTarget(snapshot,"catalog:fr",box(-202),"preserve")).toBe("parked");
  expect(recoveredTarget(snapshot,"catalog:en",box(-200),"preserve")).toBe("parked");
  expect(recoveredTarget({...snapshot,scrollY:0},"catalog:fr",box(0),"preserve")).toBe("natural");
 });
 it("distinguishes an accepted destination from automatic geometry and unknown layout movement",()=>{
  expect(recoveredTarget(null,"catalog:fr",box(-200),"preserve")).toBeNull();
  expect(recoveredTarget(null,"catalog:fr",box(-200),"reset-destination")).toBe("parked");
  expect(recoveredTarget(null,"contact:en",box(0),"reset-destination")).toBe("natural");
  const previous=initialScrollIntent(500,7);
  const unassigned=sampleIntent(previous,100,false);expect(unassigned.direction).toBeNull();expect(unassigned.intent.epoch).toBe(8);
  expect(sampleIntent(unassigned.intent,84,true).direction).toBe("up");
 });
});

it("bounds stale visual viewport offsets and restores only an intentional floating header",()=>{
 expect(boundedViewportTop(400,700,844,1)).toBe(144);
 expect(boundedViewportTop(-20,700,844,1)).toBe(0);
 expect(boundedViewportTop(180,844,844,1)).toBe(0);
 expect(boundedViewportTop(200,500,844,2)).toBe(0);
 const snapshot={identity:"artworks:fr",scrollY:900,target:"floating" as const};
 expect(resumedTarget(snapshot,"artworks:fr",box(-450))).toBe("floating");
 expect(resumedTarget(snapshot,"contact:fr",box(-450))).toBe("parked");
 expect(resumedTarget(snapshot,"artworks:fr",box())).toBe("natural");
});
