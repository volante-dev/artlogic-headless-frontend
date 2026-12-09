'use client';
type Event='poster_ready'|'poster_failed'|'first_useful'|'selected'|'first_frame'|'playback_failed'|'retry'|'disposed';
type Context='hero'|'editorial'|'carousel'|'immersive'|'other';
type Reason='not_allowed'|'not_ready'|'capability_absent'|'denied'|'timeout'|'network'|'decode'|'stalled'|'disposed'|'unknown';
let pageBudget=32;
export function makeDeliveryObserver(context:Context,enabled:boolean,sampleRate=.05){
 let budget=8;const sampled=enabled&&Math.random()<Math.min(1,Math.max(0,sampleRate)),started=performance.now();
 return (event:Event,fields:{role?:string;knownSizeBytes?:number;reason?:Reason}={})=>{
  if(!sampled||budget<=0||pageBudget<=0)return;budget--;pageBudget--;
  // Cross-origin or Range transfer cannot be inferred from the known file size.
  const payload={version:1,event,context,role:fields.role??null,elapsedMs:Math.min(300000,Math.max(0,Math.round(performance.now()-started))),knownSizeBytes:fields.knownSizeBytes??null,transferredBytes:null,transferSource:'unknown',cache:'unknown',reason:fields.reason??null};
  void fetch('/api/public-media-delivery/observations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'omit',cache:'no-store',keepalive:true}).catch(()=>undefined);
 };
}
