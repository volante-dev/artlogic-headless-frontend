import "server-only";
import {randomUUID} from "node:crypto";
type ProcessState={id:string;homeReads:number;started:number};
const key=Symbol.for("artlogic.public-home.diagnostics");
const globals=globalThis as typeof globalThis&{[key: symbol]:ProcessState|undefined};
const state=globals[key]??=( {id:randomUUID(),homeReads:0,started:performance.now()} );
export function beginHomeRead(optimized:boolean){
 const sequence=++state.homeReads,start=performance.now(),identity={instanceId:state.id,sequence,firstHome:sequence===1,optimized};
 console.info(JSON.stringify({event:"public_home_begin",...identity,uptimeMs:Math.round(start-state.started)}));
 return (mode:"legacy"|"fresh"|"prepared"|"unavailable")=>console.info(JSON.stringify({event:"public_home_end",...identity,mode,durationMs:Math.round(performance.now()-start)}));
}
