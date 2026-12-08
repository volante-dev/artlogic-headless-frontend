import type {ScrollPolicy} from "./scroll-reveal-state";
export type HeaderScrollEvent={type:"automatic"|"controlled";reason:string}|{type:"rebase";reason:string;policy:ScrollPolicy};
type Snapshot={autoDepth:number;controlledDepth:number};
type Channel={automatic:Map<symbol,ScrollPolicy>;controlled:Set<symbol>;listeners:Set<(event:HeaderScrollEvent)=>void>;releasePolicy:ScrollPolicy};
const documents=new WeakMap<Document,Channel>();
function channel(doc:Document){let c=documents.get(doc);if(!c){c={automatic:new Map(),controlled:new Set(),listeners:new Set(),releasePolicy:"preserve"};documents.set(doc,c);}return c;}
function emit(c:Channel,e:HeaderScrollEvent){for(const listener of [...c.listeners])listener(e);}
export function subscribeHeaderScroll(doc:Document,listener:(event:HeaderScrollEvent)=>void){const c=channel(doc);c.listeners.add(listener);return()=>{c.listeners.delete(listener);};}
export function headerScrollSnapshot(doc:Document):Snapshot{const c=channel(doc);return {autoDepth:c.automatic.size,controlledDepth:c.controlled.size};}
export function beginAutomaticScroll(reason:string,policy:ScrollPolicy,doc:Document=document){
 const c=channel(doc),key=Symbol(reason);if(!c.automatic.size)c.releasePolicy="preserve";
 if(policy==="reset-destination")c.releasePolicy=policy;
 c.automatic.set(key,policy);emit(c,{type:"automatic",reason});
 return()=>{if(!c.automatic.delete(key))return;if(!c.automatic.size){const policy=c.releasePolicy;c.releasePolicy="preserve";emit(c,{type:"rebase",reason,policy});}};
}
export function beginControlledUserScroll(reason:string,doc:Document=document){
 const c=channel(doc),key=Symbol(reason);c.controlled.add(key);emit(c,{type:"controlled",reason});
 return()=>{if(c.controlled.delete(key))emit(c,{type:"controlled",reason});};
}
export function rebaseHeaderScroll(reason:string,policy:ScrollPolicy,doc:Document=document){
 const c=channel(doc);if(c.automatic.size&&policy==="reset-destination")c.releasePolicy=policy;
 emit(c,{type:"rebase",reason,policy});
}
