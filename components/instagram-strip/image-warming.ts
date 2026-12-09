/** Used by the ring, the entrance and keyboard focus. It also admits images
 * whose source is intentionally absent until the strip approaches the viewport. */
export function warmInstagramImage(img:HTMLImageElement){
 img.loading="eager";
 img.dataset.instagramWarm="true";
 img.dispatchEvent(new Event("instagram:warm"));
}

/** React commits the admitted source asynchronously. Wait for that commit, not an
 * empty img.decode() call, when a visitor jumps straight to a small static strip. */
export async function decodeWarmedInstagramImage(img:HTMLImageElement){
 if(!img.getAttribute("src")){
  await new Promise<void>(resolve=>{
   const done=()=>{clearTimeout(timer);observer.disconnect();resolve();};
   const observer=new MutationObserver(()=>{if(img.getAttribute("src"))done();});
   const timer=setTimeout(done,1800);
   observer.observe(img,{attributes:true,attributeFilter:["src"]});
   if(img.getAttribute("src"))done();
  });
 }
 if(img.getAttribute("src"))await img.decode();
}
