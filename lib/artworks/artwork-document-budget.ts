/** 048 durations; the visitor clock is independent of server transport. */
export const ARTWORK_VISITOR_BUDGET_MS=10_000;
export const ARTWORK_SERVER_BUDGET_MS=8_000;
export const ARTWORK_API_BUDGET_MS=7_000;
const API_RESERVE_MS=1_000;
export const ARTWORK_DEADLINE_HEADER="x-artwork-document-deadline";
export const ARTWORK_BUDGET_HEADER="x-artwork-document-budget-ms";
export const ARTWORK_TRACE_HEADER="x-artwork-document-trace-id";
export interface ArtworkServerBudget{deadline:number;remaining(now?:number):number;apiRemaining(now?:number):number}
function serverBudget(deadline:number):ArtworkServerBudget{
 const remaining=(now=Date.now())=>Math.max(0,Math.floor(deadline-now));
 return {deadline,remaining,apiRemaining:(now=Date.now())=>Math.max(0,Math.min(ARTWORK_API_BUDGET_MS,remaining(now)-API_RESERVE_MS))};
}
export function createArtworkServerBudget(now=Date.now()){return serverBudget(now+ARTWORK_SERVER_BUDGET_MS);}
export function parseArtworkDeadline(value:string|null|undefined,now=Date.now()):ArtworkServerBudget|null{
 if(!value||!/^\d{1,16}$/.test(value))return null;
 const deadline=Number(value);
 if(!Number.isSafeInteger(deadline)||deadline>now+ARTWORK_SERVER_BUDGET_MS)return null;
 return serverBudget(deadline);
}
export function artworkFetchSignal(remaining:number,caller?:AbortSignal){
 if(!Number.isFinite(remaining)||remaining<=0)return AbortSignal.abort(new DOMException("Deadline reached","TimeoutError"));
 const timeout=AbortSignal.timeout(Math.max(1,Math.floor(remaining)));
 return caller?AbortSignal.any([caller,timeout]):timeout;
}
