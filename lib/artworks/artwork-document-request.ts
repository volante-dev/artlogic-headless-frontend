import "server-only";
import {AsyncLocalStorage} from "node:async_hooks";
import {headers} from "next/headers";
import {ARTWORK_DEADLINE_HEADER,ARTWORK_TRACE_HEADER,createArtworkServerBudget,parseArtworkDeadline,type ArtworkServerBudget} from "./artwork-document-budget";
export const ARTWORK_STRICT_HEADER="x-artwork-document-strict";
export const ARTWORK_ROUTING_ID="x-artwork-document-routing-id";
export const ARTWORK_ROUTING_PATH="x-artwork-document-routing-path";
export const ARTWORK_ROUTING_CONTEXT="x-artwork-document-routing-context";
export interface ArtworkRequestContext{budget:ArtworkServerBudget;traceId:string;strict:boolean}
const scope=new AsyncLocalStorage<ArtworkRequestContext>();
export function withArtworkRequestContext<T>(context:ArtworkRequestContext,work:()=>T):T{return scope.run(context,work);}
export function currentArtworkRequestContext(){return scope.getStore();}
export async function artworkRequestContext():Promise<ArtworkRequestContext|null>{
 const active=scope.getStore();if(active)return active;
 // This helper also runs in public readers with explicit language headers
 // outside a Next request. Those readers do not own an artwork budget.
 const h=await headers().catch(()=>null);
 if(!h)return null;
 const budget=parseArtworkDeadline(h.get(ARTWORK_DEADLINE_HEADER)),id=h.get(ARTWORK_TRACE_HEADER);
 return budget&&id&&/^[0-9a-f-]{36}$/i.test(id)?{budget,traceId:id,strict:h.get(ARTWORK_STRICT_HEADER)==="1"}:null;
}
export function newArtworkRequestContext(strict:boolean):ArtworkRequestContext{return{budget:createArtworkServerBudget(),traceId:crypto.randomUUID(),strict};}
export function setArtworkRequestContext(h:Headers,value:ArtworkRequestContext){
 h.set(ARTWORK_DEADLINE_HEADER,String(value.budget.deadline));h.set(ARTWORK_TRACE_HEADER,value.traceId);h.set(ARTWORK_STRICT_HEADER,value.strict?"1":"0");
}
export function stripArtworkRequestContext(h:Headers){for(const name of [...h.keys()])if(name.startsWith("x-artwork-document-"))h.delete(name);}
