import type {Representation} from './authorization';
export function selectVideoRepresentation(items:readonly Representation[],input:{width:number;height:number;devicePixelRatio:number;fit:'cover'|'contain';decorative:boolean;saveData:boolean;compactViewport?:boolean}):Representation|undefined{
 const video=items.filter(r=>r.mimeType==='video/mp4'&&r.width&&r.height);
 const preferred=input.decorative?video.filter(r=>r.hasAudio===false):video.filter(r=>r.role.startsWith('mp4-'));
 const candidates=(preferred.length?preferred:input.decorative?video:[]).sort((a,b)=>(a.width!*a.height!)-(b.width!*b.height!)||a.byteSize-b.byteSize);
 if(input.saveData)return candidates[0];
 // Decorative compact-screen clips trade pixel density for bandwidth. Do not cap artwork
 // films, explicit audio, desktop, or clips for which no lower representation is ready.
 const compact=input.decorative&&input.compactViewport;
 const economical=compact?candidates.filter(r=>/-(480|720)$/.test(r.role)):[];
 const eligible=economical.length?economical:candidates;
 const dpr=compact?1:Math.min(2,Math.max(1,input.devicePixelRatio)),w=Math.max(1,input.width)*dpr,h=Math.max(1,input.height)*dpr;
 return eligible.find(r=>{const factor=input.fit==='cover'?Math.max(w/r.width!,h/r.height!):Math.min(w/r.width!,h/r.height!);return factor<=1;})??eligible.at(-1);
}
