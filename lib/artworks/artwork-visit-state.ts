import {ARTWORK_VISITOR_BUDGET_MS} from "./artwork-document-budget";
export type ArtworkVisitPhase="pending"|"essentialReady"|"ready"|"unavailable"|"error"|"cancelled";
export type ArtworkVisitSnapshot={generation:number;reference:string;locale:string;started:number;deadline:number;state:ArtworkVisitPhase;signal:AbortSignal};
const terminal=new Set<ArtworkVisitPhase>(["ready","unavailable","error","cancelled"]);
/** Visit-owned absolute deadline; route/frame resolution alone is never success. */
export class ArtworkVisitState{
 private generation=0;
 private value:ArtworkVisitSnapshot|null=null;
 private controller:AbortController|null=null;
 private timer:ReturnType<typeof setTimeout>|null=null;
 constructor(private readonly onDeadline:(attempt:ArtworkVisitSnapshot)=>void){}
 snapshot(){return this.value;}
 start(reference:string,locale:string,started=performance.now()){
  this.dispose();
  const controller=new AbortController();this.controller=controller;
  const value:ArtworkVisitSnapshot={generation:++this.generation,reference,locale,started,deadline:started+ARTWORK_VISITOR_BUDGET_MS,state:"pending",signal:controller.signal};
  this.value=value;
  this.timer=setTimeout(()=>this.expire(value.generation),Math.max(0,value.deadline-performance.now()));
  return value;
 }
 current(generation:number){return this.value?.generation===generation&&!terminal.has(this.value.state)&&!this.value.signal.aborted;}
 /** Ready visits may still receive same-generation optional resources, until cancelled or replaced. */
 accepts(generation:number,reference?:string,locale?:string){
  const value=this.value;
  return !!value&&value.generation===generation&&!value.signal.aborted&&(!reference||value.reference===reference)&&(!locale||value.locale===locale)&&(value.state==="ready"||!terminal.has(value.state)&&performance.now()<value.deadline);
 }
 /** A server-resolved canonical address may update the identity, never the deadline. */
 rebind(generation:number,reference:string,locale:string){
  if(!this.current(generation)||this.expireIfDue(generation))return false;
  this.value={...this.value!,reference,locale};return true;
 }
 private expire(generation:number){
  if(!this.current(generation))return;
  this.value={...this.value!,state:"error"};this.clearTimer();this.controller?.abort();this.onDeadline(this.value);
 }
 private expireIfDue(generation:number){
  if(!this.current(generation)||performance.now()<this.value!.deadline)return false;
  this.expire(generation);return true;
 }
 private transition(generation:number,state:ArtworkVisitPhase){
  // A timer callback may be held behind a long main-thread task. A delayed adoption
  // must not win merely because the callback has not yet executed.
  if(!this.current(generation)||this.expireIfDue(generation))return false;
  this.value={...this.value!,state};
  if(terminal.has(state)){this.clearTimer();if(state!=="ready")this.controller?.abort();}
  return true;
 }
 essentialReady(generation:number){if(this.value?.generation===generation&&this.value.state==="essentialReady")return this.accepts(generation);return this.transition(generation,"essentialReady");}
 ready(generation:number){return this.transition(generation,"ready");}
 unavailable(generation:number){return this.transition(generation,"unavailable");}
 error(generation:number){return this.transition(generation,"error");}
 cancel(generation:number){
  if(this.value?.generation!==generation||this.value.signal.aborted)return false;
  this.value={...this.value,state:"cancelled"};this.clearTimer();this.controller?.abort();return true;
 }
 private clearTimer(){if(this.timer!==null){clearTimeout(this.timer);this.timer=null;}}
 dispose(){this.clearTimer();if(this.value&&(!terminal.has(this.value.state)||this.value.state==="ready"))this.value={...this.value,state:"cancelled"};this.controller?.abort();this.controller=null;}
}
