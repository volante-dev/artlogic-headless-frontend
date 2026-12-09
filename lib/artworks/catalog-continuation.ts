const temporaryStatuses=new Set([502,503,504]);

/** Continue a read once after a transient gateway/service error. Keep the same
 * page, revision, filters and total deadline. Never retry conflicts or quotas. */
export async function fetchCatalogContinuation(url:string,options:RequestInit,signal:AbortSignal,fetcher:typeof fetch=fetch):Promise<Response>{
 for(let attempt=0;attempt<2;attempt++){
  signal.throwIfAborted();
  try{
   const response=await fetcher(url,{...options,signal});
   if(attempt===1||!temporaryStatuses.has(response.status))return response;
   await response.body?.cancel().catch(()=>undefined);
  }catch(error){if(signal.aborted||attempt===1)throw error;}
  await new Promise<void>((resolve,reject)=>{
   if(signal.aborted){reject(signal.reason);return;}
   const abort=()=>{clearTimeout(timer);reject(signal.reason);};
   const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);resolve();},450);
   signal.addEventListener('abort',abort,{once:true});
  });
 }
 throw new Error('service_unavailable');
}
