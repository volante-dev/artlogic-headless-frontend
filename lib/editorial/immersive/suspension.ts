type Reason='surface'|'fullscreen'|'hidden'|'header-menu'|'header-only';
export class EditorialSuspensions{
 private tokens=new Map<symbol,Reason>();private listeners=new Set<()=>void>();private generation=0;private headerOriginY:number|undefined;
 private readerReasons=()=>[...this.tokens.values()].filter(reason=>reason!=='header-only');
 snapshot=()=>this.readerReasons().length;
 headerPrioritySnapshot=()=>[...this.tokens.values()].filter(reason=>reason!=='header-menu').length;
 /** Only the first external owner can supply the saved page origin. */
 headerPriorityOrigin=()=>this.headerOriginY;
 foregroundFullscreen=()=>{const reasons=this.readerReasons();return reasons.length>0&&reasons.every(reason=>reason==='fullscreen');};
 focusEpoch=()=>this.generation;
 canRestoreFocus=(epoch:number)=>epoch===this.generation&&this.snapshot()===0&&this.headerPrioritySnapshot()===0;
 subscribe=(listener:()=>void)=>{this.listeners.add(listener);return()=>{this.listeners.delete(listener);};};
 acquire=(reason:Reason='surface',originY?:number)=>{
  if(reason!=='header-menu'&&this.headerPrioritySnapshot()===0)this.headerOriginY=originY!==undefined&&Number.isFinite(originY)?Math.max(0,originY):undefined;
  const token=Symbol(reason);this.generation++;this.tokens.set(token,reason);this.emit();
  return()=>{if(this.tokens.delete(token)){if(this.headerPrioritySnapshot()===0)this.headerOriginY=undefined;this.emit();}};
 };
 private emit(){for(const listener of this.listeners)listener();}
}
