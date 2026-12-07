export type RingGeometry={count:number;width:number;gap:number;viewport:number;mobile:boolean;pitch:number;step:number;period:number;canMove:boolean};
export function makeRing(count:number,width:number,gap:number,viewport:number,mobile:boolean):RingGeometry{
 const pitch=width+gap,step=pitch/(mobile?2:1),period=(mobile&&count%2===1?2:1)*count*step;
 return {count,width,gap,viewport,mobile,pitch,step,period,canMove:count>1&&width>0&&gap>=0&&viewport>0&&count*step>=viewport+width+gap};
}
export function ringPhase(ring:RingGeometry,phase:number){return ring.period>0?((phase%ring.period)+ring.period)%ring.period:0;}
export function ringSpeed(ring:RingGeometry){return ring.width/7.5;}
export function ringPosition(ring:RingGeometry,index:number,phase:number){
 phase=ringPhase(ring,phase);
 const k=ring.count>0&&ring.step>0?index+ring.count*Math.ceil((phase-ring.width-index*ring.step)/(ring.count*ring.step)):index;
 return {index,x:k*ring.step-phase,row:ring.mobile?((k%2)+2)%2:0};
}
export function focusPhase(ring:RingGeometry,index:number,phase:number){
 const p=ringPosition(ring,index,phase),max=Math.max(0,ring.viewport-ring.width);
 if(p.x>=0&&p.x<=max)return ringPhase(ring,phase);
 // Align the actual unique element without relocating other links in the DOM.
 return ringPhase(ring,phase+p.x-Math.max(0,Math.min(max,p.x)));
}
