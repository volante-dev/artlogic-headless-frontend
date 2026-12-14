import "server-only";

type ArtworkRequestStage="ingress"|"routing"|"response_body";
export function logArtworkRequest(
 traceId:string,stage:ArtworkRequestStage,started:number,details:{remainingMs?:number;status?:number;mode?:"prepared"|"fresh"|"mixed"}={}
){
 if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(traceId))return;
 const durationMs=Math.min(120000,Math.max(0,Math.round(performance.now()-started)));
 const remainingMs=details.remainingMs===undefined?undefined:Math.min(8000,Math.max(0,Math.round(details.remainingMs)));
 console.info(JSON.stringify({
  event:"frontend_artwork_document",traceId,stage,durationMs,remainingMs,status:details.status,mode:details.mode
 }));
}
