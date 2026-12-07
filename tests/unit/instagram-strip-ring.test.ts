import {describe,it,expect} from "vitest";
import {makeRing,ringPosition,ringPhase,ringSpeed,focusPhase} from "../../components/instagram-strip/ring";
describe("Instagram strip geometry",()=>{
 it("moves a single vignette width in 15 seconds",()=>{
  const ring=makeRing(15,300,375,12,12,1440,false);expect(ring.canMove).toBe(true);expect(ringSpeed(ring)*15).toBeCloseTo(300);expect(ring.period).toBe(15*312);
 });
 it("maintains both offset rows for odd counts across the actual period",()=>{
  const ring=makeRing(15,270,337.5,10,10,390,true);expect(ring.period).toBe(30*140);expect(ring.rowPitch).toBe(347.5);
  for(let phase=0;phase<ring.period;phase+=17){
   const visible=Array.from({length:15},(_,i)=>ringPosition(ring,i,phase)).filter(p=>p.x+ring.width>0&&p.x<390);
   for(const row of [0,1]){const x=visible.filter(p=>p.row===row).map(p=>p.x).sort((a,b)=>a-b);expect(x.length).toBeGreaterThan(0);expect(visible.filter(p=>p.row===row).every(p=>p.y===row*(ring.height+ring.rowGap))).toBe(true);for(let i=1;i<x.length;i++)expect(x[i]!-x[i-1]!).toBeCloseTo(ring.pitch);}
   expect(new Set(visible.map(p=>p.index)).size).toBe(visible.length);
  }
  for(let i=0;i<15;i++)expect(ringPosition(ring,i,0)).toEqual(ringPosition(ring,i,ring.period));
 });
 it("recycles after fully disappearing and never while on screen",()=>{
  const ring=makeRing(7,240,300,10,10,375,true);expect(ring.canMove).toBe(true);
  for(let phase=0;phase<ring.period;phase+=1){for(let i=0;i<7;i++){const a=ringPosition(ring,i,phase),b=ringPosition(ring,i,phase+1);if(a.row!==b.row||Math.abs(a.x-b.x)>1.1){expect(a.x+ring.width).toBeLessThanOrEqual(1.1);expect(b.x).toBeGreaterThanOrEqual(ring.viewport);}}}
 });
 it("uses static composition whenever unique posts cannot fill a loop",()=>{
  for(const n of [0,1,2])expect(makeRing(n,240,300,10,10,390,true).canMove).toBe(false);
  expect(makeRing(14,240,300,10,10,1920,false).canMove).toBe(true);
  expect(makeRing(15,0,0,10,10,390,true).canMove).toBe(false);
 });
 it("focuses a link visibly without animation and handles negative/manual offsets",()=>{
  const ring=makeRing(15,250,312.5,12,12,390,true);for(let i=0;i<15;i++){const phase=focusPhase(ring,i,1234),pos=ringPosition(ring,i,phase);expect(pos.x).toBeGreaterThanOrEqual(-.001);expect(pos.x+ring.width).toBeLessThanOrEqual(390.001);}
  expect(ringPhase(ring,-1)).toBe(ring.period-1);
 });
});
