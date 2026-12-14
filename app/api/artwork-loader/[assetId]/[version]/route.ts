import {loadConfig,stringValue} from "@/lib/config/env";
import {privateHeaders} from "@/lib/api/client";

const maxBytes=81920;
type Context={params:Promise<{assetId:string;version:string}>};
async function relay(request:Request,{params}:Context){
 const {assetId,version}=await params;
 if(!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(assetId)||!/^[a-f0-9]{64}$/.test(version)||new URL(request.url).search){
  return new Response(null,{status:400,headers:privateHeaders});
 }
 const config=loadConfig();
 if(config.PUBLIC_ARTWORK_DOCUMENT_RENDER_ENABLED!=="true")return new Response(null,{status:501,headers:privateHeaders});
 const signal=AbortSignal.any([request.signal,AbortSignal.timeout(2000)]);
 try{
  const path="/v1/public/artwork-loaders/"+assetId+"/"+version;
  const response=await fetch(new URL(path,stringValue(config,"BACKEND_URL")),{
   method:request.method,cache:"no-store",redirect:"error",credentials:"omit",headers:{Accept:"image/webp"},signal
  });
  const length=Number(response.headers.get("content-length"));
  if(response.status!==200||response.headers.get("content-type")!=="image/webp"||response.headers.has("set-cookie")||
    !Number.isSafeInteger(length)||length<1||length>maxBytes){
   await response.body?.cancel();
   return new Response(null,{status:[404,501].includes(response.status)?response.status:503,headers:privateHeaders});
  }
  const headers={...privateHeaders,"Content-Type":"image/webp","Content-Length":String(length)};
  if(request.method==="HEAD")return new Response(null,{headers});
  const reader=response.body?.getReader();
  if(!reader)throw new Error("loader_unavailable");
  try{
   const bytes=new Uint8Array(length);let offset=0;
   for(;;){
    const part=await reader.read();
    if(part.done)break;
    if(offset+part.value.byteLength>length)throw new Error("loader_invalid_size");
    bytes.set(part.value,offset);offset+=part.value.byteLength;
   }
   if(offset!==length)throw new Error("loader_invalid_size");
   return new Response(bytes,{headers});
  }finally{await reader.cancel().catch(()=>undefined);reader.releaseLock();}
 }catch{return new Response(null,{status:503,headers:privateHeaders});}
}

export const GET=relay;
export const HEAD=relay;
