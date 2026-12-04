import {fallbackFavicons} from './fallback.generated';
type Dependencies={backendUrl:string;allowedOrigins:readonly string[];mock:boolean;fetch:typeof fetch;signal?:AbortSignal;warn:(event:Record<string,unknown>)=>void};
export const faviconFiles=['favicon.ico','icon-32.png','icon-192.png','icon-512.png','apple-touch-icon.png'] as const;
const cache=(seconds:number)=>({'Cache-Control':`public, max-age=${seconds}, s-maxage=${seconds}`,'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
const maxFaviconBytes=2*1024*1024;

async function faviconBytes(response:Response,mime:'image/png'|'image/x-icon'){
 const type=response.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase();
 const length=Number(response.headers.get('content-length')??0);
 if(!response.ok||!response.body||length>maxFaviconBytes||type!==mime&&!(mime==='image/x-icon'&&type==='image/vnd.microsoft.icon')){
  await response.body?.cancel();throw Error('invalid_favicon_content');
 }
 const reader=response.body.getReader(),chunks:Uint8Array[]=[];let size=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>maxFaviconBytes){await reader.cancel();throw Error('favicon_too_large');}chunks.push(value);}}
 finally{reader.releaseLock();}
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
 const signature=mime==='image/png'?[137,80,78,71,13,10,26,10]:[0,0,1,0];
 if(bytes.length<=signature.length||!signature.every((byte,i)=>bytes[i]===byte))throw Error('invalid_favicon_signature');
 return bytes;
}

export async function faviconResponse(request:Request,o:Dependencies){
 const query=new URL(request.url).searchParams,name=query.get('file')??'favicon.ico';
 if([...query.keys()].some(key=>key!=='file')||query.getAll('file').length>1||!faviconFiles.includes(name as typeof faviconFiles[number]))return new Response(null,{status:404});
 const file=name as typeof faviconFiles[number],fallback=fallbackFavicons[file];
 let fallbackSeconds=300;
 try{
  const response=await o.fetch(o.backendUrl.replace(/\/$/,'')+'/v1/public/site-favicon?file='+encodeURIComponent(file),{headers:{Accept:'application/json'},redirect:'manual',cache:'no-store',signal:AbortSignal.any([AbortSignal.timeout(2000),...(o.signal?[o.signal]:[])])});
  await response.body?.cancel();
  if(response.status===307){
   const url=new URL(response.headers.get('location')??'');
   if(!o.allowedOrigins.includes(url.origin)||url.username||url.password||url.hash||!url.pathname.startsWith('/storage/v1/object/sign/')||!url.searchParams.get('token')||url.protocol!=='https:'&&!(o.mock&&['127.0.0.1','localhost'].includes(url.hostname)))throw Error('invalid_delivery_url');
   // Favicons are tiny, public branding assets. Keep the crawler-facing URL
   // on the site's hostname rather than exposing expiring signed Storage URLs.
   const storage=await o.fetch(url.href,{headers:{Accept:fallback.mime},redirect:'manual',cache:'no-store',signal:AbortSignal.any([AbortSignal.timeout(3000),...(o.signal?[o.signal]:[])])});
   const bytes=await faviconBytes(storage,fallback.mime);
   return new Response(bytes,{headers:{...cache(300),'Content-Type':fallback.mime}});
  }
  if(response.status!==404)throw Error('favicon_unavailable');
 }catch{fallbackSeconds=30;o.warn({event:'site_favicon_fallback',reason:'dependency_unavailable'});}
 return new Response(new Uint8Array(Buffer.from(fallback.base64,'base64')),{headers:{...cache(fallbackSeconds),'Content-Type':fallback.mime}});
}
