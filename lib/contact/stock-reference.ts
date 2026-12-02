/** A missing reference never prevents an artwork inquiry. No provider request is made. */
export async function readArtworkStockNumber(input:{id:string;backendUrl:string;key:string;timeoutMs:number},request:typeof fetch=fetch):Promise<string|null>{
 if(!input.key)return null;
 try{
  const response=await request(input.backendUrl.replace(/\/$/,"")+"/v1/internal/contact/artworks/"+encodeURIComponent(input.id)+"/reference",{headers:{Accept:"application/json","X-Contact-Key":input.key},cache:"no-store",redirect:"error",signal:AbortSignal.timeout(Math.max(1,Math.min(input.timeoutMs,1500)))});
  // 404 covers an old API and a reference whose artwork is no longer public.
  if(response.status===404){await response.body?.cancel();return null;}
  if(!response.ok){await response.body?.cancel();console.warn("contact_stock_reference_unavailable",{status:response.status});return null;}
  if(response.headers.get("content-type")?.split(";")[0]!=="application/json")throw new Error("invalid_response");
  const reader=response.body?.getReader();if(!reader)throw new Error("empty_response");
  const chunks:Uint8Array[]=[];let size=0;
  try{for(;;){const part=await reader.read();if(part.done)break;size+=part.value.length;if(size>4096)throw new Error("response_limit");chunks.push(part.value);}}finally{await reader.cancel().catch(()=>{});}
  const value:unknown=JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if(!value||typeof value!=="object"||Array.isArray(value)||!("stockNumber"in value))throw new Error("invalid_reference");
  const stock=value.stockNumber;
  if(stock===null)return null;
  if(typeof stock!=="string"||!stock.trim()||stock.length>120||Array.from(stock).some(c=>c.charCodeAt(0)<32||c.charCodeAt(0)===127))throw new Error("invalid_reference");
  return stock.trim();
 }catch{console.warn("contact_stock_reference_unavailable",{reason:"request_or_response_failed"});return null;}
}
